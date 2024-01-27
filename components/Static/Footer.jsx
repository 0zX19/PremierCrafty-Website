import Link from "next/link";
import { Menu } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/solid';
import Tippy from '@tippyjs/react';


export default function Footer() {

    return (
        <>
<footer className="pt-10 lg:pt-10 sm:pt-10 md:pt-10 pb-15 lg:pb-15 sm:pb-15 md:pb-10">
<div className="max-w-screen-xl p-4 py-20 mx-auto lg:py-16 md:p-8 lg:p-10">
                <div className="grid grid-cols-2 gap-x-10 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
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
                                    <Link href="/ourbot">
                                        <a className="hover:underline text-lg font-medium">Our Bots</a>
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
                                    <li>
                                        <Link href="/product">
                                        <a className="hover:underline text-lg font-medium">Product</a>
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href="/gallery">
                                        <a className="hover:underline text-lg font-medium">Gallery</a>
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
                <h2 class="text-white font-medium mt-3 sm:mt-0 sm:mb-3">Our Bots</h2>
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot">
                        <a className="hover:underline text-lg font-medium">Cathy</a>
                    </Link>
                    </li>
                </ul>
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=797688230869991456&permissions=1101725223184&scope=bot%20applications.commands">
                        <a className="hover:underline text-lg font-medium">Haruka</a>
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
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=1019882909634666516&permissions=1515015630199&scope=applications.commands%20bot">
                        <a className="hover:underline text-lg font-medium">Callista</a>
                    </Link>
                    </li>
                </ul>
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot">
                        <a className="hover:underline text-lg font-medium">Amber Na</a>
                    </Link>
                    </li>
                </ul>
                <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://discord.com/api/oauth2/authorize?client_id=1092311221476266004&permissions=2147483656&scope=bot">
                        <a className="hover:underline text-lg font-medium">Erina</a>
                    </Link>
                    </li>
                </ul>
            </div>
            </div>
            <div className="col-span-1">
                <div>
                <h2 class="text-white/90 font-medium mt-4 sm:mt-0 sm:mb-4">Help And Support</h2>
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
                <div className="col-span-2">
                <div>
                    <h2 class="text-white/90 font-medium mt-4 sm:mt-0 sm:mb-4">Follow Us</h2>
                    <ul class="text-gray-600 dark:text-gray-400">
                    <li>
                    <Link href="https://instagram.com/premiercrafty/">
                        <a className="hover:underline text-lg font-medium"><i className={`transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-instagram fa-lg text-white`} /></a>
                    </Link>
                     <Link href="https://discord.gg/CV5WQuWf9G">
                        <a className="ps-8 hover:underline text-lg font-medium"><i className={`transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-discord fa-lg text-white`} /></a>
                    </Link>
                    <Link href="mailto:chevlax.ab@gmail.com">
                        <a className="ps-8 hover:underline text-lg font-medium"><i className={`transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-google fa-lg text-white`} /></a>
                    </Link>
                    </li>
                    </ul>
                </div>
                </div>
        </div>
    </div>
    <div class="text-center">
        <a href="/" className="flex items-center justify-center mb-5 text-2xl font-semibold text-white">
        <img src="/img/crafty.png" className="h-6 mr-3 sm:h-9 rounded-full" />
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
