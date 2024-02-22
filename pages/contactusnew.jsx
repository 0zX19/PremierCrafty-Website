import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";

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
        <input type="hidden" name="redirect" value="https://web3forms.com/success"/>
        <div className="mb-4">
                <label for="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" className="border-2 border-gray-300 p-2 rounded-lg w-full h-32 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="Your message" required></textarea>
            </div>        
        <div className="h-captcha" data-captcha="true"></div>
        <button type="submit" className="bg-indigo-500 text-white p-2 rounded-lg font-semibold w-full hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">Send</button>

                {/* <input type="hidden" name="access_key" value="6932e95c-5cfa-4216-9f7a-2f1b9e96171b" />
                <input type="hidden" name="subject" value="New Submission from your Website" />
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
                <label for="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" className="border-2 border-gray-300 p-2 rounded-lg w-full h-32 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="Your message" required></textarea>
            </div>
            <div class="h-captcha" data-captcha="true"></div>
            <button type="submit" className="bg-indigo-500 text-white p-2 rounded-lg font-semibold w-full hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">Send</button>
            <p class="text-base text-center text-gray-500" id="result"></p> */}
        </form>
        <div class="mt-4 text-sm text-gray-600">
        Powered by <a href="https://web3forms.com/" class="underline" target="_blank">Web3Forms</a>.
        </div>
        <script src="https://web3forms.com/client/script.js" async defer></script>
    </div>
        </div>
    </div>
  </div>
</div>
</div>
    </>
  )
  }
