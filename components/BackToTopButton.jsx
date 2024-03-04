"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const BackToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 500) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <>
      {isVisible && (
        <button
          className="dark: fixed bottom-4 right-4 transform rounded-full bg-blue-500 p-3 text-white shadow-md shadow-blue-500 hover:bg-blue-600 dark:bg-blue-500"
          onClick={scrollToTop}
        >
          <FaArrowUp className="animate-bounce" size={20} />
        </button>
      )}
    </>
  );
};

export default BackToTopButton;
