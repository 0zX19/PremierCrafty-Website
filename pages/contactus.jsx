import { useForm } from "react-hook-form";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useState } from "react";
import Modal from "../components/Modal";
import { documentById } from "../lib/listFunc";
import { X } from "../components/Icon";
export default function contactus() {
  const { register: reg, getValues } = useForm();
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
        title: "Please complete the captcha",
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
        title: "Your message has been sent!",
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

  // Buat register input
  const register = (name) => ({
    ...reg(name, { required: true }),
  });

  // Buat check apakah sudah ada token
  const onHCaptchaChange = () => {
    setHasToken(true);
  };

  return (
    <>
      <Modal id="modal">
        <div className="bg-white rounded p-8 w-5/6 lg:w-2/4">
          <button type="button" onClick={() => documentById("modal").close()}>
            <X className="text-red-500 w-8 h-8" />
          </button>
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
            <div className="max-w-xl mx-auto my-10 bg-white p-5 rounded-md shadow-sm">
              <div className="m-7">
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
                    value="New Submission from Web3Forms"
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
                        First Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="first_name"
                        placeholder="Andri"
                        className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        {...register("first_name")}
                      />
                    </div>
                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="lname"
                        className="block text-sm mb-2 text-black dark:text-black"
                      >
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="last_name"
                        id="lname"
                        placeholder="Hermawan"
                        className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        {...register("last_name")}
                      />
                    </div>
                  </div>

                  <div className="flex mb-6 space-x-4">
                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="email"
                        className="block text-sm mb-2 text-black dark:text-black"
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="chevlax.ab@gmail"
                        className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        {...register("email")}
                      />
                    </div>

                    <div className="w-full md:w-1/2">
                      <label
                        htmlFor="Discord Username"
                        className="block text-sm mb-2 text-black dark:text-black"
                      >
                        Discord User
                      </label>
                      <input
                        type="text"
                        name="Discord Username"
                        id="discordusername"
                        placeholder="username"
                        className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        {...register("Discord Username")}
                      />
                    </div>
                  </div>
                  <div className="mb-6">
                  <label
                        htmlFor="Discord ID"
                        className="block text-sm mb-2 text-black dark:text-black"
                      >
                        Discord ID
                      </label>
                      <input
                        type="text"
                        name="Discord ID"
                        id="discordid"
                        placeholder="ID"
                        className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        {...register("Discord ID")}
                      />
                  </div>
                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-sm mb-2 text-black dark:text-black"
                    >
                      Your Message
                    </label>

                    <textarea
                      rows="5"
                      name="message"
                      id="message"
                      placeholder="Your Message"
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
                      size="compact"
                      loadAsync
                      sitekey="cbeff04b-27c6-4a72-8fb5-185e1aff1e7f"
                      onVerify={onHCaptchaChange}
                      cleanup={hasToken}
                      onChalExpired={() => setHasToken(false)}
                      onExpire={() => setHasToken(false)}
                    />
                  </div>
                  <div className="mb-6">
                    <button
                      type="submit"
                      className="w-full px-3 py-4 text-white bg-indigo-500 rounded-md focus:bg-indigo-600 focus:outline-none"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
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
