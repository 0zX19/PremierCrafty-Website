import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";
import { IoSend } from "react-icons/io5";

export default function contactusnew() {
  return (
    <>
<div className="py-20">
<h1 className="text-2xl font-semibold text-center text-white capitalize lg:text-3xl dark:text-white animate-flip-up animate-once animate-ease-in animate-normal">Contact Us</h1>

<div className="flex justify-center mx-auto mt-6">
    <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
    <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
    <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
</div>
<p class="font-semibold max-w-2xl mx-auto mt-6 text-center text-gray-500 dark:text-gray-300 animate-flip-up animate-once animate-ease-in animate-normal">
Fill up the form below to send us a message.
        </p>
<div className="flex items-center min-h-screen">
  <div className="container mx-auto">
    <div className="max-w-xl mx-auto my-10 bg-white p-5 rounded-md shadow-sm">
      <div className="m-7">
        <form action="https://api.web3forms.com/submit" method="POST" id="form">
          <input type="hidden" name="access_key" value="6932e95c-5cfa-4216-9f7a-2f1b9e96171b" />
          <input type="hidden" name="subject" value="Haloo Ada Orderan masuk"/>
          <input type="hidden" name="from_name" value="Your Website Name"/>
          <div className="flex mb-6 space-x-4">
            <div className="w-full md:w-1/2">
              <label for="fname" className="block text-sm mb-2 text-black dark:text-black">First Name</label>
              <input type="text" name="name" id="first_name" placeholder="John" required className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
            <div className="w-full md:w-1/2">
              <label for="lname" className="block text-sm mb-2 text-black dark:text-black">Last Name</label>
              <input type="text" name="last_name" id="lname" placeholder="Doe" required className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
          </div>

          <div className="flex mb-6 space-x-4">
            <div className="w-full md:w-1/2">
              <label for="email" className="block text-sm mb-2 text-black dark:text-black">Email Address</label>
              <input type="email" name="email" id="email" placeholder="you@company.com" required className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>

            <div className="w-full md:w-1/2">
              <label for="product" className="block text-sm mb-2 text-black dark:text-black">Product Choose</label>
              <input type="text" name="product" id="product" placeholder="Server Builder" required className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>

            <div className="w-full md:w-1/2">
              <label for="product" className="block text-sm mb-2 text-black dark:text-black">Product Choose</label>
              <input type="text" name="product" id="product" placeholder="Server Builder" required className="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
            <div class="w-full md:w-1/2">
              <label for="phone" class="block text-sm mb-2 text-black dark:text-black">Phone Number</label>
              <input type="text" name="phone" id="phone" placeholder="+62 (896) 1234-567" required class="w-full px-3 py-2 border-2 border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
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
          <div className="mb-6">
          <div className="h-captcha" data-error-callback="onError" data-captcha="true"></div>
          </div>
          <p className="text-base text-center text-gray-400" id="result"></p>
        </form>
        <script src="https://web3forms.com/client/script.js" async defer></script>
        <script src="https://js.hcaptcha.com/1/api.js?hl=en" async defer></script>
      </div>
    </div>
  </div>
</div>
{/* <h1 className="text-2xl font-semibold text-center text-white capitalize lg:text-3xl dark:text-white animate-flip-up animate-once animate-ease-in animate-normal">Contact Us</h1>

<div className="flex justify-center mx-auto mt-6">
    <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
    <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
    <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
</div>
<p class="font-semibold max-w-2xl mx-auto mt-6 text-center text-gray-500 dark:text-gray-300 animate-flip-up animate-once animate-ease-in animate-normal">
Fill up the form below to send us a message.
        </p>
<div className="flex items-center min-h-screen">
<div className="container mx-auto">
    <div className="max-w-md mx-auto my-10 bg-white p-5 rounded-md shadow-sm">
        <div className="m-7">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <form action="https://api.web3forms.com/submit" method="POST">
        <input type="hidden" name="access_key" value="6932e95c-5cfa-4216-9f7a-2f1b9e96171b"/>
        <input type="checkbox" name="botcheck" class="hidden"/>
        <input type="hidden" name="subject" value="Haloo Ada Orderan masuk"/>
        <div className="mb-4">
                <label for="name" className="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" id="name" name="name" className="border-2 border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="John Doe" required/>
            </div>
        <div className="mb-4">
                <label for="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" id="email" name="email" className="border-2 border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="johndoe@example.com" required/>
        </div>
        <div className="mb-4">
                <label for="phone" className="block text-sm font-medium text-gray-700">Phone</label>
                <input type="text" id="phone" name="phone" className="border-2 border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="+62 (896) 1234-567" required/>
            </div>
        <div className="mb-4">
                <label for="product" className="block text-sm font-medium text-gray-700">The product you choose</label>
                <input type="text" id="product" name="product" className="border-2 border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="Server Builder" required/>
        </div>    
        <input type="hidden" name="redirect" value="https://web3forms.com/success"/>
        <div className="mb-4">
                <label for="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" className="border-2 border-gray-300 p-2 rounded-lg w-full h-32 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="Your message" required></textarea>
            </div>        
        <button type="submit" className="bg-indigo-500 text-white p-2 rounded-lg font-semibold w-full hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100"><i className={`cursor-pointer fa-paper-plane fa-sm text-white mr-2`}/>Send</button>
        <div className="h-captcha" data-error-callback="onError" data-captcha="true"></div>
        </form>
        <div class="mt-4 text-sm text-gray-600">
        Powered by <a href="https://web3forms.com/" className="text-center underline" target="_blank">Web3Forms</a>.
        </div>
        <script src="https://web3forms.com/client/script.js" async defer></script>
        <script src="https://js.hcaptcha.com/1/api.js?hl=en" async defer></script>
    </div>
        </div>
    </div>
  </div>
</div> */}
</div>
    </>
  )
  }
