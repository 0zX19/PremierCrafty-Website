import Link from "next/link";
import { Menu } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/solid';
import Tippy from '@tippyjs/react';

export default function Footer() {

    return (
        <>
            <footer className="py-10 sm:p-6">
                <div className="md:flex md:justify-between">
                    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
                    <div className="mb-6 md:mb-0">
                        <a href="https://discord.gg/crafty" className="flex items-center">
                            <img src="https://cdn.discordapp.com/attachments/922681442885054565/992684405795594290/1647036279919.png" className="mr-3 h-8" alt="Crafty Logo"/>
                            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Premier Crafty</span>
                        </a>
                    </div>
                    <div>
                        <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Follow us</h2>
                        <ul className="text-gray-600 dark:text-gray-400">
                            <li className="mb-4">
                                <a href="https://github.com/andrihermawan1997" className="hover:underline ">Github</a>
                            </li>
                            <li>
                                <a href="https://discord.gg/crafty" className="hover:underline">Discord</a>
                            </li>
                        </ul>
                    </div>
                        <div>
                        <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Legal</h2>
                        <ul className="text-gray-600 dark:text-gray-400">
                            <li className="mb-4">
                                <a href="/privacy" className="hover:underline">Privacy Policy</a>
                            </li>
                            <li>
                                <a href="/tos" className="hover:underline"> Terms Of Service</a>
                            </li>
                        </ul>
                    </div>
                    </div>
                    <div className="mt-10 grid content-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                        <p className="text-white text-center sm:text-left text-opacity-50">
                        &copy; {new Date().getFullYear()} Premier Crafty.
                        </p>
                    </div>
                </div>
            </footer>

        </>
    );
};
