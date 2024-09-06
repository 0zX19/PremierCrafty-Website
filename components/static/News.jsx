import { cn } from "@/lib/utils";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * @param {{
 *   id: string;
 *   className?: string;
 *   children: JSX.Element;
 *   leading?: JSX.Element;
 *   disableAnimation?: boolean;
 *   disable?: boolean;
 * }} param0
 */
export default function News({
  children,
  id,
  className,
  leading,
  disable,
  disableAnimation,
}) {
  const controls = useAnimation();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const times = [30000];
  const timeoutIdRef = useRef(null);

  useEffect(() => {
    if (disable || disableAnimation) {
      return () => {
        if (timeoutIdRef.current) {
          clearTimeout(timeoutIdRef.current);
        }
      };
    }

    let currentIndex = 0;

    const animate = async () => {
      await controls.start({ scale: 1.2 });
      await controls.start({ scale: 1 });
    };

    const startLoop = () => {
      animate();
      currentIndex = (currentIndex + 1) % times.length;
      timeoutIdRef.current = setTimeout(startLoop, times[currentIndex]);
    };

    timeoutIdRef.current = setTimeout(startLoop, times[currentIndex]);

    return () => {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, [disable, disableAnimation, controls, times]);

  return !disable ? (
    <motion.div
      initial={{ opacity: 0.5 }}
      whileInView={{
        y: 0,
        opacity: 1,
        transition: { duration: 0.7, delay: 0.4 },
      }}
      className={cn(
        id,
        "relative z-50 flex w-full items-center justify-center bg-color_custom-900/70 p-4 shadow-2xl",
        className,
      )}
    >
      <div className="flex items-center text-sm font-bold opacity-80 md:text-base lg:text-lg">
        <motion.div
          initial={{ opacity: 0.2, y: 8 }}
          whileInView={{
            y: 0,
            opacity: 1,
            transition: { duration: 0.7, delay: 0.4 },
          }}
          onMouseEnter={() => controls.start({ scale: 1.1 })}
          onMouseLeave={() => controls.start({ scale: 1 })}
          animate={controls}
        >
          {children}
        </motion.div>
        {leading && (
          <div className="absolute right-6 cursor-pointer text-xl opacity-50 transition hover:opacity-100">
            {leading}
          </div>
        )}
      </div>
    </motion.div>
  ) : null;
}
