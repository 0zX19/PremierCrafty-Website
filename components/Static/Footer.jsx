import Link from "next/link";
import { Menu } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/solid';
import Tippy from '@tippyjs/react';

export default function Footer() {

    return (
        <>

<footer>
    <div class="max-w-screen-xl p-4 py-6 mx-auto lg:py-16 md:p-8 lg:p-10">
                        {/* <div className="col-span-3">
                            <div className="flex items-center space-x-5">
                                <img src="https://cdn.discordapp.com/attachments/922681442885054565/992684405795594290/1647036279919.png" className="rounded-full w-12" />
                                <p className="font-semibold text-xl text-white">Premier Crafty</p>
                            </div>
                        </div> */}
                <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
                <div className="col-span-1">
                            <div>
                            <h2 className="text-white font-medium mt-3 sm:mt-0 sm:mb-3">Company</h2>
                                <ul className="text-gray-600 dark:text-gray-400">
                                    <li>
                                    <Link href="/about">
                                        <a className="hover:underline text-lg font-medium">About Us</a>
                                    </Link>
                                    </li>
                                    <li>
                                    <Link href="/partners">
                                        <a className="hover:underline text-lg font-medium">Partners</a>
                                    </Link>
                                    </li>
                                    <li>
                                    <Link href="/">
                                        <a className="hover:underline text-lg font-medium">Bot Cathy</a>
                                    </Link>
                                    </li>
                                    <li>
                                    <Link href="/staff">
                                        <a className="hover:underline text-lg font-medium">Staff & Teams</a>
                                    </Link>
                                    </li>
                                    <li>
                                        <Link href="/review">
                                        <a className="hover:underline text-lg font-medium">Review</a>
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                         </div>
                         <div className="col-span-1">
                            <div>
                                <h2 class="text-white font-medium mt-3 sm:mt-0 sm:mb-3">Legal</h2>
                                <ul class="text-gray-600 dark:text-gray-400">
                                    <li>
                                    <Link href="/privacy">
                                        <a className="hover:underline text-lg font-medium">Privacy Policy</a>
                                    </Link>
                                    </li>
                                    <li>
                                    <Link href="/tos">
                                        <a className="hover:underline text-lg font-medium">Terms Of Service</a>
                                    </Link>
                                    </li>
                                </ul>
                            </div>
                            </div>
            <div className="col-span-1">
                <div>
                <h2 class="text-white font-medium mt-3 sm:mt-0 sm:mb-3">Invite Our Bot</h2>
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot">
                        <a className="hover:underline text-lg font-medium">Cathy</a>
                    </Link>
                    </li>
                </ul>
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=944291538542940203&permissions=2196884800&scope=bot%20applications.commands">
                        <a className="hover:underline text-lg font-medium">Haruka Music</a>
                    </Link>
                    </li>
                </ul>
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=1048836503054327848&permissions=3524608&scope=bot">
                        <a className="hover:underline text-lg font-medium">Music Station 🎧</a>
                    </Link>
                    </li>
                </ul>
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=1043097465236238377&permissions=36964352&scope=bot">
                        <a className="hover:underline text-lg font-medium">Music Station 1</a>
                    </Link>
                    </li>
                </ul>
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=1043099317801603112&permissions=37079040&scope=bot">
                        <a className="hover:underline text-lg font-medium">Music Station 2</a>
                    </Link>
                    </li>
                </ul>
            </div>
            </div>
            <div className="col-span-1">
                <div>
                    <h2 class="text-white font-medium mt-3 sm:mt-0 sm:mb-3">Help And Support</h2>
                    <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="/contact">
                        <a className="hover:underline text-lg font-medium">Contact Us</a>
                    </Link>
                    </li>
                    <li>
                    <Link href="/FAQs">
                        <a className="hover:underline text-lg font-medium">FAQs</a>
                    </Link>
                    </li>
                    </ul>
                </div>
                </div>
                <div className="col-span-1">
                <div>
                    <h2 class="text-white font-medium mt-3 sm:mt-0 sm:mb-3">Follow Us</h2>
                    <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://instagram.com/premiercrafty/">
                        <a className="hover:underline text-lg font-medium">Instagram</a>
                    </Link>
                    </li>
                    <li>
                    <Link href="mailto:premiercrafty@gmail.com">
                        <a className="hover:underline text-lg font-medium">Email</a>
                    </Link>
                    </li>
                    <li>
                    <Link href="https://discord.gg/CV5WQuWf9G">
                        <a className="hover:underline text-lg font-medium">Discord</a>
                    </Link>
                    </li>
                    </ul>
                </div>
                </div>
        </div>
    </div>
    <hr className="my-6 border-4 border-blue-500/100 hover:border-slate-400 animate-pulse sm:mx-auto lg:my-8"/>
    <div class="text-center">
        <a href="/" className="flex items-center justify-center mb-5 text-2xl font-semibold text-white">
        <img src="https://cdn.discordapp.com/attachments/922681442885054565/992684405795594290/1647036279919.png" className="h-6 mr-3 sm:h-9 rounded-full" />
        Premier Crafty
        </a>
        <span className="block text-sm text-center text-gray-500 dark:text-gray-400">
        Copyright &copy; {new Date().getFullYear()} <a href="https://discord.gg/CV5WQuWf9G" className="text-purple-600 hover:underline dark:text-purple-500">Premier Crafty</a>. All rights reserved.
        </span>
    </div>
</footer>
        </>
    );
};
