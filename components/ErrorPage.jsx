import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import Image from "next/image";

const ErrorPage = ({ code, message }) => {
  const [clicked, setClicked] = useState(false);
  const router = useRouter();

  return (
    <>
      <Head>
        <title>{code} | Premier Crafty</title>
      </Head>
      <div className="mx-auto max-w-7xl py-20 text-center">
        <div className="flex w-full justify-center">
          <Image width="400" src="/img/bck3.png" alt="bck-img" />
        </div>
        <h1 className="text-4xl font-extrabold text-white">{code}</h1>
        <p className="text-xl font-thin text-white text-opacity-75">
          {message}
        </p>
        <button
          className="w-42 mt-2 rounded-xl bg-amber-400 px-7 py-2 font-medium text-zinc-900 shadow-lg shadow-amber-600/20 transition duration-200 hover:bg-opacity-50"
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
    </>
  );
};

export default ErrorPage;
