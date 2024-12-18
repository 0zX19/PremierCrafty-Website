"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowLeft, FaSpinner } from "react-icons/fa";

/**
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: "404: Page Not Found",
};

const ErrorPage = ({ code, message }) => {
  const [clicked, setClicked] = useState(false);
  const router = useRouter();

  return (
    <div className="mx-auto mb-[20rem] max-w-7xl text-center">
      <div className="flex w-full justify-center">
        <Image
          height="400"
          width="400"
          src="/img/bck3.png"
          alt="bck-img"
        />
      </div>

      <div className="mb-8 mt-3">
        <h1 className="text-4xl font-extrabold text-white">{code}</h1>
        <p className="text-xl font-thin text-white text-opacity-75">
          {message}
        </p>
      </div>

      <button
        className="w-42 rounded-xl bg-color_custom-400 px-7 py-2 font-medium text-zinc-900 shadow-lg shadow-color_custom-600/20 transition duration-200 hover:bg-opacity-50"
        onClick={() => {
          setClicked(true);
          router.back();
        }}
      >
        {clicked ? (
          <FaSpinner />
        ) : (
          <div className="flex items-center justify-center space-x-4">
            <FaArrowLeft />
            <span>Go Back</span>
          </div>
        )}
      </button>
    </div>
  );
};

export default ErrorPage;
