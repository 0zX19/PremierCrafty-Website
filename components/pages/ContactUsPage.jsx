"use client";

import { cn } from "@/lib/utils";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { Alert } from "@mui/material";
import { Label } from "@radix-ui/react-label";
import { CheckIcon, XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import Image from "next/image";
import Link from "next/link";
import SocialMedia from "@/lib/ListFooter/list_social_media";
import Tippy from "@tippyjs/react";

const getWindowDimensions = () => {
  const { innerWidth: width, innerHeight: height } =
    typeof window !== "undefined"
      ? window
      : {
          innerWidth: 0,
          innerHeight: 0,
        };
  return {
    width,
    height,
  };
};

const useWindowDimensions = () => {
  const [windowDimensions, setWindowDimensions] = useState(
    getWindowDimensions(),
  );
  useEffect(() => {
    function handleResize() {
      setWindowDimensions(getWindowDimensions());
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return windowDimensions;
};

export default function PageContactUs() {
  const defaultSendMessage = {
    icon: undefined,
    severity: "success",
    message: "",
  };
  const defaultTimeout = 5000;

  const { register, handleSubmit, reset } = useForm();

  const [token, setToken] = useState(null);
  const captchaRef = useRef(null);

  const [valid, setValid] = useState(false);
  const [alertCaptcha, setAlertCaptcha] = useState(false);

  const [sendTimeout, setSendTimeout] = useState(false);

  const [sendMessage, setSendMessage] = useState(defaultSendMessage);

  const handlerCleanUp = () => {
    reset();
    setAlertCaptcha(false);
    setToken(null);
    setValid(false);
    captchaRef.current?.resetCaptcha();
  };

  const handlerTimeoutSendMessage = (valueFirst) => {
    if (valueFirst) {
      setSendTimeout(valueFirst);
      setTimeout(() => {
        setSendTimeout((prev) => !prev);
      }, defaultTimeout);
    }
  };

  const handlerSendMessage = ({
    icon,
    severity,
    message,
    available = false,
  }) => {
    setSendMessage({ icon, severity, message });
    handlerTimeoutSendMessage(available);
  };

  const onSubmitForm = async (data) => {
    if (!valid) {
      setAlertCaptcha(true);
      return;
    }

    const {
      email,
      first_name,
      last_name,
      discord_username,
      discord_id,
      message,
    } = data;
    const fullname = `${first_name} ${last_name}`;

    const profileUser = {
      name: fullname,
      avatar:
        "https://media.discordapp.net/attachments/922681442885054565/1208951265720274984/cattyyy.png?ex=6600d61a&is=65ee611a&hm=181483f56c2528c0725d93290c6edbd680f714e48dfeeb7ab466d64ca9553503&=&format=webp&quality=lossless&width=314&height=314",
    };

    const fields = [
      {
        name: "Email",
        value: email,
        inline: false,
      },
      {
        name: "Full Name",
        value: fullname,
        inline: false,
      },
      {
        name: "Discord Username",
        value: discord_username,
        inline: false,
      },
      {
        name: "Discord ID",
        value: discord_id,
        inline: false,
      },
      {
        name: "Message",
        value: message,
        inline: false,
      },
    ];

    const webhookBody = {
      username: "Cathy Notification",
      avatar_url:
        "https://media.discordapp.net/attachments/922681442885054565/1208951265720274984/cattyyy.png?ex=6600d61a&is=65ee611a&hm=181483f56c2528c0725d93290c6edbd680f714e48dfeeb7ab466d64ca9553503&=&format=webp&quality=lossless&width=314&height=314",
      content:
        "`Ping!🚨`||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||||​||",
      embeds: [
        {
          color: 2094335,
          author: {
            name: profileUser.name,
            icon_url: profileUser.avatar,
          },
          fields: fields,
          title: "🚨 Hey ada pesan masuk",
        },
      ],
    };

    try {
      const response = await fetch(process.env.WEBHOOK_KEY, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(webhookBody),
      });
      if (response.ok) {
        handlerSendMessage({
          icon: <CheckIcon fontSize="inherit" />,
          severity: "success",
          message: "📨 Your message has been sent!",
          available: true,
        });
        handlerCleanUp();
      } else {
        throw new Error(await response.text());
      }
    } catch (error) {
      // console.error(error);
      handlerSendMessage({
        icon: <XIcon fontSize="inherit" />,
        severity: "error",
        message: "Internal Error",
        available: true,
      });
    }

    setTimeout(() => {
      handlerSendMessage({ ...defaultSendMessage, available: false });
    }, defaultTimeout);
  };

  return (
    <div className="mb-[10rem] mt-[15rem]">
      <div className="mb-12 flex w-full flex-col text-center">
        <h1 className="animate-flip-up text-center text-3xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-5xl dark:text-white">
          Contact Us
        </h1>
        <p className="mx-auto text-base leading-relaxed lg:w-2/3">
          Fill up the form below to send us a message.
        </p>
      </div>
      <div className="relative mx-auto mb-[7rem] grid grid-flow-row grid-cols-1 flex-col items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
        <div className="container relative mx-auto flex flex-col-reverse gap-5 px-5 py-6 lg:grid lg:grid-cols-2">
          <div className="undrag animation-timing-function mx-auto w-full animate-fade-left rounded-xl animate-alternate animate-fill-backwards animate-once animate-ease-in-out">
            <div className="flex w-full items-center">
              <div className="mx-auto mb-10 w-full max-w-xl">
                <div className="rounded-md bg-white py-1 text-white shadow-sm">
                  <div className="m-5 lg:m-7">
                    <form id="form" onSubmit={handleSubmit(onSubmitForm)}>
                      <div className="mb-6 grid w-full gap-5">
                        <div className="grid w-full grid-rows-1 gap-5 md:grid-cols-2">
                          <div className="w-full">
                            <Label
                              htmlFor="fname"
                              className="mb-2 block text-sm text-black after:text-color_custom-400 after:content-['*']"
                            >
                              First Name
                            </Label>
                            <Input
                              type="text"
                              required
                              autoComplete="off"
                              name="name"
                              id="first_name"
                              placeholder="e.g.,Andri"
                              className="w-full rounded-lg border-2 border-blue-300 p-2 px-3 py-2 text-black focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-blue-300  dark:bg-white"
                              {...register("first_name", {
                                required: true,
                              })}
                            />
                          </div>
                          <div className="w-full">
                            <Label
                              htmlFor="lname"
                              className="mb-2 block text-sm text-black after:text-color_custom-400 after:content-['*']"
                            >
                              Last Name
                            </Label>
                            <Input
                              type="text"
                              required
                              autoComplete="off"
                              name="last_name"
                              id="lname"
                              placeholder="Hermawan"
                              className="w-full rounded-lg border-2 border-blue-300 p-2 px-3 py-2 text-black focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-blue-300 dark:bg-white"
                              {...register("last_name", { required: true })}
                            />
                          </div>
                        </div>
                        <div className="w-full">
                          <Label
                            htmlFor="email"
                            className="mb-2 block text-sm text-black after:text-color_custom-400 after:content-['*']"
                          >
                            Email
                          </Label>
                          <Input
                            type="text"
                            required
                            autoComplete="off"
                            name="email"
                            id="email"
                            placeholder="chevlax.ab@gmail.com"
                            className="w-full rounded-lg border-2 border-blue-300 p-2 px-3 py-2 text-black focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-blue-300  dark:bg-white"
                            {...register("email", {
                              required: true,
                            })}
                          />
                        </div>
                        <div className="w-full">
                          <Label
                            htmlFor="discord_username"
                            className="mb-2 block text-sm text-black after:text-color_custom-400 after:content-['*']"
                          >
                            Discord Username
                          </Label>
                          <Input
                            type="text"
                            required
                            autoComplete="off"
                            name="discord_username"
                            id="discord_username"
                            placeholder="andrihermawan"
                            className="w-full rounded-lg border-2 border-blue-300 p-2 px-3 py-2 text-black focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-blue-300 dark:bg-white"
                            {...register("discord_username", {
                              required: true,
                            })}
                          />
                        </div>
                        <div className="w-full">
                          <Label
                            htmlFor="discord_id"
                            className="mb-2 block text-sm text-black after:text-color_custom-400 after:content-['*']"
                          >
                            Discord ID
                          </Label>
                          <Input
                            type="text"
                            required
                            autoComplete="off"
                            name="discord_id"
                            id="discord_id"
                            placeholder="Example: 795708124442918913"
                            className="w-full rounded-lg border-2 border-blue-300 p-2 px-3 py-2 text-black focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-blue-300 dark:bg-white"
                            {...register("discord_id", { required: true })}
                          />
                        </div>
                      </div>

                      <div className="mb-6 h-full">
                        <Label
                          htmlFor="message"
                          className="mb-2 block text-sm text-black after:text-color_custom-400 after:content-['*']"
                        >
                          Message
                        </Label>
                        <Textarea
                          rows="5"
                          name="message"
                          id="message"
                          placeholder="Type here..."
                          className="w-full rounded-lg border-2 border-blue-300 bg-white p-2 px-3 py-2 text-black focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:border-blue-300 dark:bg-white"
                          required
                          {...register("message", { required: true })}
                        />
                      </div>

                      <div className="flex justify-center">
                        <HCaptcha
                          custom
                          reCaptchaCompat
                          sitekey={process.env.KEY_SITE}
                          ref={captchaRef}
                          onError={(err) => {
                            setToken(null);
                            setValid(false);
                            setAlertCaptcha(true);
                          }}
                          onChalExpired={() => {
                            setToken(null);
                            setValid(false);
                            setAlertCaptcha(true);
                          }}
                          onVerify={(token) => {
                            setToken(token);
                            setValid(true);
                            setAlertCaptcha(false);
                          }}
                          onExpire={() => {
                            setToken(null);
                            setValid(false);
                            setAlertCaptcha(true);
                          }}
                          size="normal"
                        />
                      </div>

                      <div
                        className="flex justify-center"
                        hidden={!alertCaptcha}
                      >
                        {alertCaptcha && (
                          <Alert
                            icon={<XIcon />}
                            className={`h-[3rem] w-auto sm:w-[19rem]`}
                            severity="error"
                          >
                            Please complete the captcha
                          </Alert>
                        )}
                      </div>
                      <div className="flex justify-center">
                        {sendTimeout && (
                          <Alert
                            icon={sendMessage.icon}
                            severity={sendMessage.severity}
                            className={`h-[3rem] w-auto sm:w-[19rem]`}
                          >
                            {sendMessage.message}
                          </Alert>
                        )}
                      </div>

                      <div className={cn("mb-6 mt-6", !alertCaptcha && "mt-3")}>
                        <div className="flex justify-end">
                          <button
                            type="submit"
                            className="duration-400 inline-flex transform place-items-end rounded-lg border bg-indigo-50 px-10 py-3.5 text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300"
                          >
                            Send Message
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
                                d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex animate-fade-right flex-col animate-alternate animate-fill-backwards animate-once animate-ease-in-out">
            <h1 className="animate-flip-up text-center text-3xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-4xl dark:text-white">
              How can we help you ?
            </h1>

            <div className="mx-auto mt-6 flex justify-center">
              <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
              <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
              <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
            </div>

            <div className="mt-8 w-full p-2 pt-8 text-center">
              <div className="col-span-1">
                <div className="grid grid-cols-3 place-items-center sm:grid-cols-3">
                  {SocialMedia.map(({ content2, image, link }, index) => {
                    return (
                      <div
                        key={index}
                        className="aspect-video place-items-center rounded-lg bg-blue-100 p-2 shadow-md drop-shadow-md hover:bg-teal-200"
                      >
                        <Link target="_blank" href={link} key={index}>
                          <Tippy
                            content={content2}
                            animation="shift-away"
                            arrow={true}
                          >
                            <Image
                              alt=""
                              width={128}
                              height={128}
                              src={image}
                              className={`fa-lg h-10 w-10 text-white`}
                            />
                          </Tippy>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <script src="https://web3forms.com/client/script.js" async defer />
    </div>
  );
}
