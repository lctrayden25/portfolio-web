import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";

interface ModalProps {
	title: string | undefined | null;
	titleCenter?: boolean;
	isOpen: boolean;
	onClose: (data?: any) => void;
	children: React.ReactNode;
	type?: "success" | "error" | "warn";
}

const InfoModal = ({
	title = null,
	titleCenter = false,
	isOpen = false,
	onClose = (data?: any) => undefined,
	children,
}: // type = "success",
ModalProps) => {
	const onModalClose = (data?: any) => {
		onClose(data);
	};

	return isOpen ? (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			// exit={{ opacity: 0 }}
			transition={{ type: "spring", duration: 0.8 }}
		>
			<div className="fixed z-[90] w-full h-full bg-slate-200 dark:bg-black dark:bg-opacity-70 bg-opacity-70 top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]">
				<div className="fixed w-[90%] top-[50%] left-[50%] max-w-[800px] bg-white dark:bg-gray-800 h-auto max-h-[600px] translate-x-[-50%] translate-y-[-50%] shadow-xl shadow-gray-400 dark:shadow-sm rounded-xl p-8 overflow-auto">
					<div className="flex items-center justify-between">
						<p
							className={`text-2xl text-[#5651e5] w-full ${
								titleCenter && `text-center dark::text-white`
							}`}
						>
							{title}
						</p>
						<div
							className="p-1 cursor-pointer hover:scale-150 ease-in duration-300"
							onClick={onModalClose}
						>
							<AiOutlineCloseCircle size={20} className="dark:text-white" />
						</div>
					</div>
					<div className="mt-4 dark:text-white">{children}</div>
				</div>
			</div>
		</motion.div>
	) : (
		<></>
	);
};

export default InfoModal;
