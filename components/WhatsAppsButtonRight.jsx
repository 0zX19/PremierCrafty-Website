"use client";

import { FaWhatsapp } from "react-icons/fa";
import { useEffect, useState } from "react";
import Link from "next/link";

const WhatsAppsButtonRight = () => {

  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 500) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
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
        <Link target="_blank" href="https://api.whatsapp.com/send?phone=6283114398015&text=%20Admin%20Premier%20Crafty">
          <button
            className="dark: fixed bottom-6 left-4 transform rounded-full bg-green-500 p-4 text-white hover:bg-green-400 dark:bg-green-500"
            >
            <FaWhatsapp size={25} />
          </button>
        </Link>
      )}
    </>
  );
};

export default WhatsAppsButtonRight;
