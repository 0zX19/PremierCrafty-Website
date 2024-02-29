import HCaptcha from "@hcaptcha/react-hcaptcha";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "../components/Modal";
import { documentById } from "../lib/listFunc";

export default function contactus() {
  const { register, getValues } = useForm();
  const [hasToken, setHasToken] = useState(false);
  const [message, setMessage] = useState({
    title: "",
    message: "",
  });
  const [open, setOpen] = useState(false);

  const handleOpen = (value) => {
    setOpen(value);
  };

  /**
   * @param {Event} event
   * @description - Buat submit form
   */
  const onSubmit = async (event) => {
    event.preventDefault();

    if (!hasToken) {
      setMessage({
        title: "❌ Please complete the captcha",
        message: `"Complete the Captcha" ensures online security by prompting users to prove they're human with simple tasks, safeguarding against bot attacks and preserving user privacy`,
      });
      handleOpen(true);
      return;
    }

    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: JSON.stringify(getValues()),
        headers: {
          "Content-Type": "application/json",
        },
      });

      setMessage({
        title: "📨 Your message has been sent!",
        message: "Confirmation that your message has been successfully sent",
      });
      handleOpen(true);

      return;
    } catch (error) {
      console.error(error);
      setMessage({
        title: "Form Submission Error",
        message:
          "This message indicates that there was an issue encountered while attempting to submit the form. Please try again later",
      });
      handleOpen(true);
    }
  };
  return (
    <>
      <Modal open={open} onClose={() => setOpen(false)}>
        <p className="text-md font-semibold text-black">{message.title}</p>
        <hr className="my-2" />
        <p className="text-black">{message.message}</p>
      </Modal>

      <div className="py-20">
        <h1 className="animate-flip-up text-center text-2xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-3xl dark:text-white">
          Contact Us
        </h1>

        <div className="mx-auto mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
        </div>

        <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white">
          Fill up the form below to send us a message.
        </p>

        <div className="flex min-h-screen items-center">
          <div className="container mx-auto">
            <div className="mx-auto my-10 max-w-xl rounded-md bg-white py-4 shadow-sm">
              <div className="m-5 lg:m-7">
                <form id="form" onSubmit={onSubmit}>
                  <input
                    type="hidden"
                    name="access_key"
                    value="6932e95c-5cfa-4216-9f7a-2f1b9e96171b"
                    {...register("access_key")}
                  />

                  <input
                    type="hidden"
                    name="subject"
                    value="Hey ada pesan masuk."
                    {...register("subject")}
                  />

                  <input
                    type="hidden"
                    name="from_name"
                    value="noreply"
                    {...register("from_name")}
                  />

                  <input
                    type="hidden"
                    name="recaptcha_response"
                    id="recaptchaResponse"
                    {...register("recaptcha_response")}
                  />

                  <input
                    type="hidden"
                    name="redirect"
                    value="https://web3forms.com/success"
                    {...register("redirect")}
                  />

                  <div className="mb-6 flex space-x-4">
                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="fname"
                        className="mb-2 block text-sm text-black dark:text-black"
                      >
                        First Name<span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="off"
                        name="name"
                        id="first_name"
                        placeholder="e.g.,Andri"
                        className="w-full rounded-lg border-2 border-gray-300 p-2 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        {...register("first_name", { required: true })}
                      />
                    </div>
                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="lname"
                        className="mb-2 block text-sm text-black dark:text-black"
                      >
                        Last Name<span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="off"
                        name="last_name"
                        id="lname"
                        placeholder="Hermawan"
                        className="w-full rounded-lg border-2 border-gray-300 p-2 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        {...register("last_name", { required: true })}
                      />
                    </div>
                  </div>

                  <div className="mb-6 flex space-x-4">
                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm text-black dark:text-black"
                      >
                        Email<span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        name="email"
                        id="email"
                        placeholder="Email"
                        className="w-full rounded-lg border-2 border-gray-300 p-2 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        {...register("email", { required: true })}
                      />
                    </div>

                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="Discord Username"
                        className="mb-2 block text-sm text-black dark:text-black"
                      >
                        Discord User<span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        autoComplete="off"
                        name="Discord Username"
                        id="discordusername"
                        placeholder="Username"
                        className="w-full rounded-lg border-2 border-gray-300 p-2 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        {...register("Discord Username", { required: true })}
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm text-black dark:text-black"
                    >
                      Message<span className="text-amber-400">*</span>
                    </label>
                    <textarea
                      rows="5"
                      name="message"
                      id="message"
                      placeholder="Type here..."
                      className="w-full rounded-lg border-2 border-gray-300 p-2 px-3 py-2 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                      {...register("message", { required: true })}
                    />
                  </div>
                  <div className={"relative mb-6"}>
                    <HCaptcha
                      onError={() => {
                        // setMessage({
                        //   title: "Captcha Error",
                        //   message:
                        //     "There something went wrong with our captcha service",
                        // });
                        // return documentById("modal").showModal();

                        setMessage({
                          title: "Captcha Error",
                          message:
                            "There something went wrong with our captcha service",
                        });
                        setOpen(true);
                      }}
                      custom
                      size="normal"
                      loadAsync
                      sitekey="cbeff04b-27c6-4a72-8fb5-185e1aff1e7f"
                      onVerify={() => setHasToken(true)}
                      onChalExpired={() => setHasToken(false)}
                      onExpire={() => setHasToken(false)}
                      cleanup={hasToken}
                    />
                  </div>
                  <div className="mb-6">
                    <div>
                      <button
                        type="submit"
                        className="lg:px-13 mt-2 w-full items-center justify-between rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 px-12 py-3 text-center text-sm font-semibold text-white drop-shadow-2xl delay-150 hover:bg-indigo-500 hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-cyan-300 lg:py-4 dark:focus:ring-cyan-800"
                      >
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
                <div className="mb-6">
                  <div className="mx-1 mt-6 flex w-full items-center justify-center">
                    <div>
                      <ul className="text-gray-600 dark:text-gray-400">
                        <li>
                          <Link
                            target="_blank"
                            href="https://instagram.com/premiercrafty/"
                          >
                            <a className="text-lg font-medium">
                              <img
                                src="/img/instagram.png"
                                className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                              />
                            </a>
                          </Link>
                          <Link
                            target="_blank"
                            href="https://discord.gg/CV5WQuWf9G"
                          >
                            <a className="ps-7 text-lg font-medium">
                              <img
                                src="/img/discord.png"
                                className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                              />
                            </a>
                          </Link>
                          <Link
                            target="_blank"
                            href="mailto:premiercrafty95@gmail.com"
                          >
                            <a className="ps-7 text-lg font-medium">
                              <img
                                src="/img/gmail.png"
                                className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                              />
                            </a>
                          </Link>
                          <Link
                            target="_blank"
                            href="https://www.paypal.com/paypalme/andrih1997"
                          >
                            <a className="ps-7 text-lg font-medium">
                              <img
                                src="/img/paypalnew.png"
                                className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                              />
                            </a>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <script
                  src="https://web3forms.com/client/script.js"
                  async
                  defer
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
