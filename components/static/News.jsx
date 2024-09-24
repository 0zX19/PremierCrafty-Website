import { cn } from "@/lib/utils";
import { XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * @param {{
 *   id: string;
 *   className?: string;
 *   children: JSX.Element;
 *   animationClick?: boolean
 *   onClose?: () => void;
 * }} props
 */
export default function NewsBanner({
  children,
  id,
  className,
  disable,
  animationClick,
  onClose,
}) {
  const timeoutRef = useRef(null);
  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isRendered, setIsRendered] = useState(false);

  const [isAnimating, setIsAnimating] = useState(false);

  const [isVisible, setIsVisible] = useState(true);

  const [currentDelayIndex, setCurrentDelayIndex] = useState(0);

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
  };

  const handlerPress = (value) => {
    setIsPressed(value);
  };

  useEffect(() => {
    const animationDelays = [45000, 30000, 50000];

    setTimeout(() => setIsRendered(true), 100);

    const triggerAnimation = () => {
      if (!isVisible) {
        return () => {
          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }
        };
      }
      if (disable || isHovered) return;

      setCurrentDelayIndex((currentDelayIndex + 1) % animationDelays.length);

      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 200);
    };

    const startAnimationLoop = () => {
      triggerAnimation();
      timeoutRef.current = setTimeout(
        startAnimationLoop,
        animationDelays[currentDelayIndex],
      );
    };

    timeoutRef.current = setTimeout(
      startAnimationLoop,
      animationDelays[currentDelayIndex],
    );

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [disable, isHovered, isVisible, currentDelayIndex]);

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
