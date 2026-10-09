"use client";

import { useEffect, useRef } from "react";
import {
	BufferAttribute,
	BufferGeometry,
	Clock,
	Float32BufferAttribute,
	Group,
	LineBasicMaterial,
	LineSegments,
	PerspectiveCamera,
	Points,
	PointsMaterial,
	Scene,
	WebGLRenderer,
} from "three";

const POINT_COUNT = 600;
const MAX_TILT = 0.15;

type HeroCanvasProps = {
	onUnavailable: () => void;
	active: boolean;
};

export default function HeroCanvas({ onUnavailable, active }: HeroCanvasProps) {
	const mountRef = useRef<HTMLDivElement>(null);
	const activeRef = useRef(active);
	const controlsRef = useRef<{ sync: () => void } | null>(null);
	activeRef.current = active;

	useEffect(() => {
		const mount = mountRef.current;
		if (!mount) return;

		let renderer: WebGLRenderer;
		try {
			renderer = new WebGLRenderer({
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
		let running = false;
		const pointer = { x: 0, y: 0 };

		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
		renderer.setClearColor(0x000000, 0);
		mount.appendChild(renderer.domElement);

		const scene = new Scene();
		const camera = new PerspectiveCamera(45, 1, 0.1, 100);
		camera.position.z = 8;
		const group = new Group();
		scene.add(group);

		const positions = new Float32Array(POINT_COUNT * 3);
		for (let index = 0; index < POINT_COUNT; index += 1) {
			positions[index * 3] = (Math.random() - 0.5) * 8;
			positions[index * 3 + 1] = (Math.random() - 0.5) * 5;
			positions[index * 3 + 2] = (Math.random() - 0.5) * 4;
		}

		const pointGeometry = new BufferGeometry();
		pointGeometry.setAttribute(
			"position",
			new BufferAttribute(positions, 3)
		);
		const pointMaterial = new PointsMaterial({
			color: 0xffffff,
			size: 0.025,
			transparent: true,
			opacity: 0.85,
			depthWrite: false,
		});
		group.add(new Points(pointGeometry, pointMaterial));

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

		const lineGeometry = new BufferGeometry();
		lineGeometry.setAttribute(
			"position",
			new Float32BufferAttribute(linePositions, 3)
		);
		const lineMaterial = new LineBasicMaterial({
			color: 0x8b7cff,
			transparent: true,
			opacity: 0.35,
		});
		group.add(new LineSegments(lineGeometry, lineMaterial));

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

		const clock = new Clock();
		let elapsed = 0;
		let onScreen = false;
		const tick = () => {
			if (!running) return;
			elapsed += clock.getDelta();
			group.rotation.y = elapsed * 0.08 + pointer.x * MAX_TILT;
			group.rotation.x = pointer.y * -MAX_TILT;
			renderer.render(scene, camera);
			frame = window.requestAnimationFrame(tick);
		};

		const sync = () => {
			const shouldRun = onScreen && activeRef.current;
			if (shouldRun) resize();
			if (shouldRun === running) return;
			running = shouldRun;
			window.cancelAnimationFrame(frame);
			if (!running) return;
			clock.getDelta();
			frame = window.requestAnimationFrame(tick);
		};
		controlsRef.current = { sync };

		const observer = new IntersectionObserver(([entry]) => {
			onScreen = entry.isIntersecting;
			sync();
		});
		const resizeObserver = new ResizeObserver(() => {
			resize();
		});

		resize();
		observer.observe(mount);
		resizeObserver.observe(mount);
		window.addEventListener("resize", resize);
		mount.addEventListener("pointermove", onPointer);

		return () => {
			controlsRef.current = null;
			running = false;
			window.cancelAnimationFrame(frame);
			observer.disconnect();
			resizeObserver.disconnect();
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

	useEffect(() => {
		const frame = window.requestAnimationFrame(() => controlsRef.current?.sync());
		return () => window.cancelAnimationFrame(frame);
	}, [active]);

	return <div ref={mountRef} className="absolute inset-0" />;
}
