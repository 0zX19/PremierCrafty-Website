import { useForm } from "react-hook-form";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { useState } from "react";

export default function contactus() {
  const { register: reg, getValues } = useForm();
  const [hasToken, setHasToken] = useState(false);

  /**
   * @param {Event} event
   * @description - Buat submit form
   */
  const onSubmit = async (event) => {
    event.preventDefault();

    if (!hasToken) {
      alert("Please complete the captcha");
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: JSON.stringify(getValues()),
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {
        alert("Your message has been sent!");
        // https://web3forms.com/success
      } else {
        alert(
          "There was an error while submitting the form. Please try again later."
        );
      }
    } catch (error) {
      console.error(error);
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
      <div className="py-20">
        <h1 className="text-2xl font-semibold text-center text-white capitalize lg:text-3xl dark:text-white animate-flip-up animate-once animate-ease-in animate-normal">
          Contact Us
        </h1>

        <div className="flex justify-center mx-auto mt-6">
          <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
          <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
          <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
        </div>
        <p className="font-semibold max-w-2xl mx-auto mt-6 text-center text-white dark:text-white animate-flip-up animate-once animate-ease-in animate-normal font-semibold">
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
                        defaultValue="Hermawan"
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
                        Email Address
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
                        Discord Username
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
                    ></textarea>
                  </div>
                  <div className={"mb-6"}>
                    <HCaptcha
                      sitekey="cbeff04b-27c6-4a72-8fb5-185e1aff1e7f"
                      onVerify={onHCaptchaChange}
                      cleanup={hasToken}
                      onChalExpired={() => setHasToken(false)}
                      onExpire={() => setHasToken(false)}
                      // onOpen={() => console.log("hCaptcha opened")}
                      // onClose={() => console.log("hCaptcha closed")}
                      // onError={(err) => console.error(err)}
                      // onLoad={() => console.log("hCaptcha loaded")}
                    />
                    {/* <div className={`${hasToken ? "hidden" : ""} text-red-600`}>
                      <strong>Please isi token nya</strong>
                    </div> */}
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
