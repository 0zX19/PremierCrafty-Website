"use client";

import { animated, useTransition } from "@react-spring/web";
import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaWhatsapp } from "react-icons/fa";
import Merta from "@/public/img/merta2.png";

const WhatsAppWidget = () => {
  const [open, setOpen] = useState(false);
  const [sendOpen, setSendOpen] = useState(false);

  const { register, handleSubmit, getValues } = useForm({
    defaultValues: {
      message: "",
    },
  });

  const transitions = useTransition(open, {
    from: { opacity: 0, x: -30 },
    enter: { opacity: 1, x: 0 },
    leave: { opacity: 0, x: 30 },
    config: {
      friction: 30,
    },
  });

  const onClick = () => {
    return setOpen((a) => !a);
  };

  const isMobileDevice = () => {
    var mobileRegex =
      /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

    return mobileRegex.test(navigator.userAgent);
  };

  const onSubmit = handleSubmit((data) => {
    if (isMobileDevice()) {
      window.open(
        `whatsapp://send?phone=6283114398015&text=${data?.message ?? "Hello i want to ask you something"}&type=phone_number&app_absent=0`,
      );
    }
    window.open(
      `https://web.whatsapp.com/send/?phone=6283114398015&text=${data?.message ?? "Hello i want to ask you something"}&type=phone_number&app_absent=0`,
      "mypopuptitle",
      "width=600,height=400",
    );

    return onClick();
  });

  return (
    <div className="fixed bottom-4 left-4 z-[9999999] shadow-sm">
      <div className="flex flex-col items-start gap-4">
        {transitions(
          (style, key) =>
            key && (
              <animated.div
                style={style}
                className={
                  "flex h-96 w-64 flex-col justify-between overflow-hidden rounded-md bg-white lg:w-80"
                }
              >
                <div className="flex h-24 items-center justify-between gap-2 bg-white px-4 py-2">
                  <div className="flex items-center gap-2 bg-white">
                    <Image
                      alt="merta"
                      className="h-12 w-12 rounded-full bg-black"
                      src={Merta}
                    />
                    <div>
                      <p className="text-xl font-semibold text-black">
                        ! ☠ | mer.
                      </p>
                      <div className="flex items-center gap-1">
                        <div className="h-2 w-2 rounded-full bg-green-400" />
                        <p className="text-xs text-black">Online</p>
                      </div>
                    </div>
                  </div>
                  <button type="button" onClick={onClick}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="h-6 w-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                <div className="h-full w-full bg-[url('/img/whatsapp.webp')]">
                  <div className="p-4">
                    <p className="w-fit rounded-md border border-black/20 bg-white px-2 py-1 text-sm text-black">
                      Hey there! Sure thing, how can I assist you?
                    </p>
                  </div>
                </div>
                <form
                  onSubmit={onSubmit}
                  className="flex h-24 items-center justify-center gap-2 bg-white px-4"
                >
                  <input
                    {...register("message")}
                    placeholder="type a message..."
                    className="w-full rounded-2xl border bg-gray-100 px-3 py-2 text-black outline-none"
                    onChange={(e) => {
                      if (e.target.value === "") {
                        setSendOpen(true);
                      } else {
                        setSendOpen(false);
                      }
                    }}
                  />
                  <button type="submit" disabled={sendOpen}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="h-8 w-8"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                      />
                    </svg>
                  </button>
                </form>
              </animated.div>
            ),
        )}

        <button
          onClick={onClick}
          type="button"
          className="rounded-full bg-green-500 p-2 text-white lg:p-3"
        >
          <FaWhatsapp className="h-auto w-6" />
        </button>
      </div>
    </div>
  );
};

export default WhatsAppWidget;
