import { useForm } from "react-hook-form";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useState } from "react";
import Modal from "../components/Modal";
import { documentById } from "../lib/listFunc";
import { X } from "../components/Icon";
import Link from "next/link"; 
export default function contactus() {
  const { register, getValues } = useForm();
  const [hasToken, setHasToken] = useState(false);
  const [message, setMessage] = useState({
    title: "",
    message: "",
  });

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
      return documentById("modal").showModal();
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
      return documentById("modal").showModal();
    } catch (error) {
      console.error(error);
      setMessage({
        title: "Form Submission Error",
        message:
          "This message indicates that there was an issue encountered while attempting to submit the form. Please try again later",
      });
      return documentById("modal").showModal();
    }
  };
  return (
    <>
      <Modal id="modal">
        <div className="bg-white rounded p-8 w-5/6 lg:w-2/4">
          <div className="w-full flex justify-end">
            <button
              type="button"
              className="w-fit"
              onClick={() => documentById("modal").close()}
            >
              <X className="text-red-500 w-8 h-8" />
            </button>
          </div>
          <p className="text-black font-semibold text-md">{message.title}</p>
          <hr className="my-2" />
          <p className="text-black">{message.message}</p>
        </div>
      </Modal>
      <div className="py-20">
        <h1 className="text-2xl font-semibold text-center text-white capitalize lg:text-3xl dark:text-white animate-flip-up animate-once animate-ease-in animate-normal">
          Contact Us
        </h1>

        <div className="flex justify-center mx-auto mt-6">
          <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
          <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
          <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
        </div>
        <p className="font-semibold max-w-2xl mx-auto mt-6 text-center text-white dark:text-white animate-flip-up animate-once animate-ease-in animate-normal">
          Fill up the form below to send us a message.
        </p>

        <div className="flex items-center min-h-screen">
          <div className="container mx-auto">
            <div className="max-w-xl mx-auto my-10 bg-white py-4 rounded-md shadow-sm">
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

                  <div className="flex mb-6 space-x-4">
                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="fname"
                        className="block text-sm mb-2 text-black dark:text-black"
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
                        className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        {...register("first_name", { required: true })}
                      />
                    </div>
                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="lname"
                        className="block text-sm mb-2 text-black dark:text-black"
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
                        className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        {...register("last_name", { required: true })}
                      />
                    </div>
                  </div>

                  <div className="flex mb-6 space-x-4">
                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="email"
                        className="block text-sm mb-2 text-black dark:text-black"
                      >
                        Email<span className="text-amber-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        name="email"
                        id="email"
                        placeholder="Email"
                        className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        {...register("email", { required: true })}
                      />
                    </div>

                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="Discord Username"
                        className="block text-sm mb-2 text-black dark:text-black"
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
                        className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        {...register("Discord Username", { required: true })}
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-sm mb-2 text-black dark:text-black"
                    >
                      Message<span className="text-amber-400">*</span>
                    </label>

                    <textarea
                      rows="5"
                      name="message"
                      id="message"
                      placeholder="Type here..."
                      className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      {...register("message")}
                    />
                  </div>
                  <div className={"mb-6 relative"}>
                    <HCaptcha
                      onError={() => {
                        setMessage({
                          title: "Captcha Error",
                          message:
                            "There something went wrong with our captcha service",
                        });
                        return documentById("modal").showModal();
                      }}
                      custom
                      size="normal"
                      loadAsync
                      sitekey="cbeff04b-27c6-4a72-8fb5-185e1aff1e7f"
                      onVerify={() => setHasToken(true)}
                      cleanup={hasToken}
                      onChalExpired={() => setHasToken(false)}
                      onExpire={() => setHasToken(false)}
                    />
                  </div>
                  <div className="mb-6">
                    <div>
                    <button
                      type="submit"
                      className="font-semibold mt-2 w-full justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 rounded-lg text-sm text-center py-3 lg:py-4 px-12 lg:px-13 items-center hover:bg-indigo-500 delay-150 drop-shadow-2xl">
                      Send Message
                    </button>
                    </div>
                  </div>
                </form>
                <div className="mb-6">

                <div className="w-full flex items-center justify-center mt-6 mx-1">
              <div>
                <ul class="text-gray-600 dark:text-gray-400">
                  <li>
                    <Link
                      target="_blank"
                      href="https://instagram.com/premiercrafty/"
                    >
                      <a className="text-lg font-medium">
                        <img
                          src="/img/instagram.png"
                          className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-instagram fa-lg text-white`}
                        />
                      </a>
                    </Link>
                    <Link target="_blank" href="https://discord.gg/CV5WQuWf9G">
                      <a className="ps-7 text-lg font-medium">
                        <img
                          src="/img/discord.png"
                          className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-instagram fa-lg text-white`}
                        />
                      </a>
                    </Link>
                    <Link target="_blank" href="mailto:premiercrafty95@gmail.com">
                      <a className="ps-7 text-lg font-medium">
                        <img
                          src="/img/gmail.png"
                          className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-instagram fa-lg text-white`}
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
                          className={`w-6 h-6 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-instagram fa-lg text-white`}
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
