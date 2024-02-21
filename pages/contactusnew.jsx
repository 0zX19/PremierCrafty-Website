import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";

export default function contactusnew() {
  return (
    <>
<div className="flex items-center min-h-screen bg-gray-50 dark:bg-gray-900">
<div className="container mx-auto">
    <div className="max-w-md mx-auto my-10 bg-white p-5 rounded-md shadow-sm">
        <div className="text-center">
            <h1 className="my-3 text-3xl font-semibold text-gray-700 dark:text-gray-200">
                Contact Us
            </h1>
            <p className="text-gray-400 dark:text-gray-400">
                Fill up the form below to send us a message.
            </p>
        </div>
        <div className="m-7">
        <form action="https://api.web3forms.com/submit" method="post">
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h1>
        <form action="#" method="post">
            <div className="mb-4">
                <label for="name" className="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" id="name" name="name" className="border-2 border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="John Doe" required/>
            </div>
            <div className="mb-4">
                <label for="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" id="email" name="email" className="border-2 border-gray-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="johndoe@example.com" required/>
            </div>
            <div className="mb-4">
                <label for="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" className="border-2 border-gray-300 p-2 rounded-lg w-full h-32 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" placeholder="Your message" required></textarea>
            </div>
            <button type="submit" className="bg-indigo-500 text-white p-2 rounded-lg font-semibold w-full hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">Send</button>
        </form>
    </div>
    </form>
        </div>
    </div>
  </div>
</div>
    </>
  )
  }
