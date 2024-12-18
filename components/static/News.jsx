"use client";

import { cn } from "@/lib/utils";
import { XIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * @param {Object} props
 * @param {string} props.id
 * @param {string} [props.className]
 * @param {JSX.Element} props.children
 * @param {boolean} [props.animationClick]
 * @param {boolean} [props.disable]
 * @param {Function} [props.onClose]
 * @param {ReturnType<typeof import("next/headers").cookies>} [props.cookies]
 */
export default function NewsBannerClient({
  children,
  id,
  className,
  disable,
  cookies,
  animationClick,
  onClose,
}) {
  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const [isVisible, setIsVisible] = useState(!disable);

  const timeoutRef = useRef(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentDelayIndex, setCurrentDelayIndex] = useState(0);

  const handlerPress = (value) => {
    setIsPressed(value);
  };

  useEffect(() => {
    const animationDelays = [45000, 30000, 50000];

    setTimeout(() => setIsRendered(true), 100);

    const startAnimation = () => {
      if (disable || isHovered || !isVisible) return;

      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 200);

      setCurrentDelayIndex(
        (prevIndex) => (prevIndex + 1) % animationDelays.length,
      );
      timeoutRef.current = setTimeout(
        startAnimation,
        animationDelays[currentDelayIndex],
      );
    };

    if (isVisible) {
      timeoutRef.current = setTimeout(
        startAnimation,
        animationDelays[currentDelayIndex],
      );
    }

    return () => {
      clearTimeout(timeoutRef.current);
    };
  }, [disable, isHovered, isVisible, currentDelayIndex]);

  const handleClose = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(false);
    if (onClose) onClose();
  }, [onClose]);

  return (
    isVisible && (
      <div
        id={id}
        className={cn(
          className,
          "news relative z-50 items-center bg-color_custom-900/70 p-4 shadow-2xl",
        )}
      >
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
                              isRendered
                                ? "translate-y-0 opacity-[1]"
                                : "-translate-y-1 opacity-[0.5]",
                              isPressed
                                ? "scale-[0.96]"
                                : "scale-[1] hover:scale-[1.1]",
                            )
                          : isAnimating
                            ? "scale-[1.2]"
                            : "scale-[1]",
                      )
                    : ""
                }
                onMouseUp={() => handlerPress(false)}
                onMouseDown={() => handlerPress(true)}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => {
                  handlerPress(false);
                  setIsHovered(false);
                }}
              >
                {children}
              </span>
            </div>
          </div>
          <XIcon
            className="cursor-pointer text-color_custom-500 hover:text-color_custom-300"
            onClick={handleClose}
          />
        </div>
      </div>
    )
  );
}
