import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";
import { IoSend } from "react-icons/io5";
import { useForm } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";

export default function contactus() {
  const [token ] = useState(null);
  const captchaRef = useRef(null);

  const onLoad = () => {
    captchaRef.current.execute();
  };

  const onHCaptchaChange = (token) => {
    setValue("h-captcha-response", token);
  };

  useEffect(() => {

    if (token)
      console.log(`hCaptcha Token: ${token}`);

  }, [token]);


  return (
    <>
<div className="py-20">
<h1 className="text-2xl font-semibold text-center text-white capitalize lg:text-3xl dark:text-white animate-flip-up animate-once animate-ease-in animate-normal">Contact Us</h1>

<div className="flex justify-center mx-auto mt-6">
    <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
    <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
    <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
</div>
<p class="font-semibold max-w-2xl mx-auto mt-6 text-center text-white dark:text-white animate-flip-up animate-once animate-ease-in animate-normal font-semibold">
Fill up the form below to send us a message.
        </p>
<div className="flex items-center min-h-screen">
  <div className="container mx-auto">
    <div className="max-w-xl mx-auto my-10 bg-white p-5 rounded-md shadow-sm">
      <div className="m-7">
        <form action="https://api.web3forms.com/submit" method="POST">
          <input type="hidden" name="access_key" value="6932e95c-5cfa-4216-9f7a-2f1b9e96171b" />
          <input type="hidden" name="subject" value="Halo ada pesan masuk"/>
          {/* <input type="hidden" name="redirect" value="https://web3forms.com/success?title=Thank%20you%20for%20ordering&desc=Your%20order%20will%20be%20processed" /> */}
          <div className="flex mb-6 space-x-4">
            <div className="w-full md:w-1/2">
              <label for="fname" className="block text-sm mb-2 text-black dark:text-black">First Name</label>
              <input type="text" name="name" id="first_name" placeholder="Andri" required className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
            <div className="w-full md:w-1/2">
              <label for="lname" className="block text-sm mb-2 text-black dark:text-black">Last Name</label>
              <input type="text" name="last_name" id="lname" placeholder="Hermawan" required className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
          </div>

          <div className="flex mb-6 space-x-4">
            <div className="w-full md:w-1/2">
              <label for="email" className="block text-sm mb-2 text-black dark:text-black">Email Address</label>
              <input type="email" name="email" id="email" placeholder="chevlax.ab@gmail" required className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>

            <div className="w-full md:w-1/2">
            <label for="Discord Username" className="block text-sm mb-2 text-black dark:text-black">Discord Username</label>
            <input type="text" name="Discord Username" id="discordusername" placeholder="username" required className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
          </div>
          <div className="mb-6">
            <label for="message" className="block text-sm mb-2 text-black dark:text-black">Your Message</label>

            <textarea rows="5" name="message" id="message" placeholder="Your Message" className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" required></textarea>
          </div>
          <div className="mb-6">
            <button type="submit" className="w-full px-3 py-4 text-white bg-indigo-500 rounded-md focus:bg-indigo-600 focus:outline-none">
            Send Message
            </button>
          </div>
          <HCaptcha
            sitekey="cbeff04b-27c6-4a72-8fb5-185e1aff1e7f"
            onLoad={onLoad}
            onVerify={onHCaptchaChange}
            ref={captchaRef}
          />
        </form>
        <script src="https://web3forms.com/client/script.js" async defer></script>
      </div>
    </div>
  </div>
</div>
</div>
    </>
  )
  }
