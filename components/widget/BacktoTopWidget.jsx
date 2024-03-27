"use client";

import { useEffect, useState } from "react";

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (typeof window !== "undefined" && window.pageYOffset > 500) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", toggleVisibility);
      return () => window.removeEventListener("scroll", toggleVisibility);
    }
  }, []);

  return (
    <>
      {isVisible && (
        <div className="fixed bottom-24 right-4 z-[99999] shadow-sm">
          <div className="flex flex-col items-end gap-4">
            <button
              className="duration-400 transform rounded-full bg-blue-500 p-2 text-white shadow-blue-500 transition animate-duration-500 hover:-translate-y-1 hover:bg-blue-600 lg:p-3 dark:bg-blue-500"
              onClick={scrollToTop}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="duration-400 animate-bounce h-8 w-8 transform rounded-full shadow-md shadow-blue-600 drop-shadow-md transition hover:-translate-y-1 lg:h-9 lg:w-9"
              >
                <path
                  fillRule="evenodd"
                  d="M11.47 7.72a.75.75 0 0 1 1.06 0l7.5 7.5a.75.75 0 1 1-1.06 1.06L12 9.31l-6.97 6.97a.75.75 0 0 1-1.06-1.06l7.5-7.5Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default BackToTopButton;
