"use client";

import { cn } from "@/lib/utils";
import Cookies from "js-cookie";
import { XIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * @param {Object} props
 * @param {string} props.id
 * @param {string} [props.className]
 * @param {JSX.Element} props.children
 * @param {boolean} [props.animationClick]
 * @param {boolean} [props.disable]
 * @param {(visible: boolean) => void} [props.onChange]
 * @param {Cookies.CookieAttributes} [props.cookieOptions]
 */
export default function NewsBanner({ children, id, className, disable, animationClick, cookieOptions, onChange }) {
	const [isPressed, setIsPressed] = useState(false);
	const [isHovered, setIsHovered] = useState(false);
	const [isRendered, setIsRendered] = useState(false);
	const [isVisible, setIsVisible] = useState(false);

	id = `news-banner-${id}`.replace(" ", "-");

	const timeoutRef = useRef(null);
	const [isAnimating, setIsAnimating] = useState(false);
	const [currentDelayIndex, setCurrentDelayIndex] = useState(0);

	useEffect(() => {
		if (Cookies.get(id) !== "true") {
			setIsVisible(true);
		}
	}, [id]);

	useEffect(() => {
		if (onChange) {
			onChange(isVisible);
		}
	}, [isVisible, onChange]);

	useEffect(() => {
		const animationDelays = [45000, 30000, 50000];

		setTimeout(() => setIsRendered(true), 100);

		const startAnimation = () => {
			if (disable || isHovered || !isVisible) return;

			setIsAnimating(true);
			setTimeout(() => setIsAnimating(false), 200);

			setCurrentDelayIndex((prevIndex) => (prevIndex + 1) % animationDelays.length);
			timeoutRef.current = setTimeout(startAnimation, animationDelays[currentDelayIndex]);
		};

		if (isVisible) {
			timeoutRef.current = setTimeout(startAnimation, animationDelays[currentDelayIndex]);
		}

		return () => clearTimeout(timeoutRef.current);
	}, [disable, isHovered, isVisible, currentDelayIndex]);

	const handleClose = useCallback(() => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current);
		}

		Cookies.set(id, "true", { ...(cookieOptions || {}) });

		setIsVisible(false);
	}, [id, cookieOptions]);

	if (!isRendered || !isVisible) {
		return null;
	}

	return (
		<div id={id} className={cn(className, "news bg-custom_color-900/70 relative z-50 items-center p-4 shadow-2xl")}>
			<div className="flex items-center justify-between">
				<div className="wrapper container mx-auto">
					<div className="flex justify-center">
						<span
							className={
								animationClick
									? cn(
											"transition-transform duration-300 ease-in-out",
											isHovered
												? cn(
														isRendered ? "translate-y-0 opacity-[1]" : "-translate-y-1 opacity-[0.5]",
														isPressed ? "scale-[0.96]" : "scale-[1] hover:scale-[1.1]",
													)
												: isAnimating
													? "scale-[1.2]"
													: "scale-[1]",
										)
									: undefined
							}
							onMouseUp={() => setIsPressed(false)}
							onMouseDown={() => setIsPressed(true)}
							onMouseEnter={() => setIsHovered(true)}
							onMouseLeave={() => {
								setIsPressed(false);
								setIsHovered(false);
							}}
						>
							{children}
						</span>
					</div>
				</div>
				<XIcon className="text-custom_color-500 hover:text-custom_color-300 cursor-pointer" onClick={handleClose} />
			</div>
		</div>
	);
}
