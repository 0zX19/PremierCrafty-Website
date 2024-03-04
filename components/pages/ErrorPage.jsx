"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export const metadata = {
  title: "404: Page Not Found",
};

const ErrorPage = ({ code, message }) => {
  const [clicked, setClicked] = useState(false);
  const router = useRouter();

  return (
    <>
      <div className="mx-auto max-w-7xl py-20 text-center">
        <div className="flex w-full justify-center">
          <Image height="400" width="400" src="/img/bck3.png" alt="bck-img" />
        </div>
        <h1 className="text-4xl font-extrabold text-white">{code}</h1>
        <p className="text-xl font-thin text-white text-opacity-75">
          {message}
        </p>
        <button
          className="w-42 mt-2 rounded-xl bg-color_custom-400 px-7 py-2 font-medium text-zinc-900 shadow-lg shadow-color_custom-600/20 transition duration-200 hover:bg-opacity-50"
          onClick={() => {
            setClicked(true);
            router.back();
          }}
        >
          {clicked ? (
            <i className="fad fa-spinner-third fa-spin text-white" />
          ) : (
            <>
              <i className="fa fa-arrow-left mr-2" />
              Go Back
            </>
          )}
        </button>
      </div>
      <div className="pb-24" />
    </>
  );
};

export default ErrorPage;
