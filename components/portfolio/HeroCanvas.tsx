"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const POINT_COUNT = 600;
const MAX_TILT = 0.15;

type HeroCanvasProps = {
	onUnavailable: () => void;
};

export default function HeroCanvas({ onUnavailable }: HeroCanvasProps) {
	const mountRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const mount = mountRef.current;
		if (!mount) return;

		let renderer: THREE.WebGLRenderer;
		try {
			renderer = new THREE.WebGLRenderer({
				alpha: true,
				antialias: false,
				powerPreference: "low-power",
			});
		} catch (error) {
			console.log(error);
			onUnavailable();
			return;
		}

		if (!renderer.getContext()) {
			renderer.dispose();
			onUnavailable();
			return;
		}

		let frame = 0;
		let running = true;
		const pointer = { x: 0, y: 0 };

		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
		renderer.setClearColor(0x000000, 0);
		mount.appendChild(renderer.domElement);

		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
		camera.position.z = 8;
		const group = new THREE.Group();
		scene.add(group);

		const positions = new Float32Array(POINT_COUNT * 3);
		for (let index = 0; index < POINT_COUNT; index += 1) {
			positions[index * 3] = (Math.random() - 0.5) * 8;
			positions[index * 3 + 1] = (Math.random() - 0.5) * 5;
			positions[index * 3 + 2] = (Math.random() - 0.5) * 4;
		}

		const pointGeometry = new THREE.BufferGeometry();
		pointGeometry.setAttribute(
			"position",
			new THREE.BufferAttribute(positions, 3)
		);
		const pointMaterial = new THREE.PointsMaterial({
			color: 0xffffff,
			size: 0.025,
			transparent: true,
			opacity: 0.85,
			depthWrite: false,
		});
		group.add(new THREE.Points(pointGeometry, pointMaterial));

		const linePositions: number[] = [];
		for (let index = 0; index < POINT_COUNT; index += 12) {
			const ax = positions[index * 3];
			const ay = positions[index * 3 + 1];
			const az = positions[index * 3 + 2];
			const limit = Math.min(index + 40, POINT_COUNT);
			for (let next = index + 1; next < limit; next += 1) {
				const bx = positions[next * 3];
				const by = positions[next * 3 + 1];
				const bz = positions[next * 3 + 2];
				const dx = ax - bx;
				const dy = ay - by;
				const dz = az - bz;
				if (dx * dx + dy * dy + dz * dz < 2.2) {
					linePositions.push(ax, ay, az, bx, by, bz);
				}
			}
		}

		const lineGeometry = new THREE.BufferGeometry();
		lineGeometry.setAttribute(
			"position",
			new THREE.Float32BufferAttribute(linePositions, 3)
		);
		const lineMaterial = new THREE.LineBasicMaterial({
			color: 0x8b7cff,
			transparent: true,
			opacity: 0.35,
		});
		group.add(new THREE.LineSegments(lineGeometry, lineMaterial));

		const resize = () => {
			const width = mount.clientWidth;
			const height = mount.clientHeight;
			if (!width || !height) return;
			camera.aspect = width / height;
			camera.updateProjectionMatrix();
			renderer.setSize(width, height, false);
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
			renderer.domElement.style.width = "100%";
			renderer.domElement.style.height = "100%";
		};

		const onPointer = (event: PointerEvent) => {
			const rect = mount.getBoundingClientRect();
			pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
			pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
		};

		const clock = new THREE.Clock();
		const tick = () => {
			if (!running) return;
			group.rotation.y = clock.getElapsedTime() * 0.08 + pointer.x * MAX_TILT;
			group.rotation.x = pointer.y * -MAX_TILT;
			renderer.render(scene, camera);
			frame = window.requestAnimationFrame(tick);
		};

		const observer = new IntersectionObserver(([entry]) => {
			running = entry.isIntersecting;
			if (running) {
				window.cancelAnimationFrame(frame);
				frame = window.requestAnimationFrame(tick);
			}
		});

		resize();
		observer.observe(mount);
		window.addEventListener("resize", resize);
		mount.addEventListener("pointermove", onPointer);

		return () => {
			running = false;
			window.cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener("resize", resize);
			mount.removeEventListener("pointermove", onPointer);
			pointGeometry.dispose();
			pointMaterial.dispose();
			lineGeometry.dispose();
			lineMaterial.dispose();
			renderer.dispose();
			renderer.domElement.remove();
		};
	}, [onUnavailable]);

	return <div ref={mountRef} className="absolute inset-0" />;
}
