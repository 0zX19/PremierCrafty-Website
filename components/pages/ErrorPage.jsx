"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowLeft, FaSpinner } from "react-icons/fa";
import { Button } from "../ui/button";

/**
 * @type {import('next').Metadata}
 */
export const metadata = { title: "404: Page Not Found" };

const ErrorPage = ({ code, message }) => {
	const [clicked, setClicked] = useState(false);
	const router = useRouter();

	return (
		<div className="pb-32">
			<div className="flex flex-col items-center text-center">
				<Image height="400" width="400" src="/img/bck3.png" alt="bck-img" />

				<div className="mt-3 mb-8">
					<h1 className="text-4xl font-extrabold text-white">{code}</h1>
					<p className="text-opacity-75 text-xl font-thin text-white">{message}</p>
				</div>

				<Button
					className="bg-custom_color-400 shadow-custom_color-600/20 hover:bg-custom_color-300 hover:bg-opacity-50 flex w-42 items-center justify-center rounded-xl px-7 py-2 font-medium text-zinc-900 shadow-lg transition duration-200"
					variant={"ghost"}
					onClick={() => {
						setClicked(true);
						router.back();
					}}
				>
					{clicked ? (
						<FaSpinner />
					) : (
						<div className="flex items-center space-x-4 font-semibold text-white">
							<FaArrowLeft />
							<span>Go Back</span>
						</div>
					)}
				</Button>
			</div>
		</div>
	);
};

export default ErrorPage;
