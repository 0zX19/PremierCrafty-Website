import Link from "next/link";
import { Menu } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/solid';
import Tippy from '@tippyjs/react';

export default function Footer() {

    return (
        <>
<footer className="py-10">
                <div className="pt-10 mx-auto">
                    <div className="lg:grid lg:grid-cols-6 gap-20 sm:gap-6">
                        <div className="col-span-3">
                            <div className="flex items-center space-x-5">
                                <img src="https://cdn.discordapp.com/attachments/922681442885054565/992684405795594290/1647036279919.png" className="rounded-full w-12" />
                                <p className="font-semibold text-xl text-white">Premier Crafty</p>
                            </div>
                        </div>
                        <div className="col-span-1 justify-start">\
                        <div className="py-4"/>
                        <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Follow Us</h2>
                            <div>
                                <Link href="https://instagram.com/premiercrafty/">
                                    <a className="text-white/100 hover:text-white hover:underline transform duration-200">
                                    <i className={`fa-brands fa-instagram`}/> Instagram
                                    </a>
                                </Link>
                            </div>
                            <div>
                                <Link href="https://discord.gg/crafty">
                                    <a className="text-white/100 hover:text-white hover:underline transform duration-200">
                                    <i className={`fa-brands fa-discord`}/> Discord
                                    </a>
                                </Link>
                            </div>
                            <div>
                                <Link href="https://github.com/andrihermawan1997">
                                    <a className="text-white/100 hover:text-white hover:underline transform duration-200">
                                    <i className={`fa-brands fa-github`}/> Github
                                    </a>
                                </Link>
                            </div>
                        </div>
                        <div className="col-span-1 justify-start">
                        <div className="py-4"/>
                        <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase dark:text-white">Legal</h2>
                            <div>
                                <Link href="/tos">
                                    <a className="text-white/100 hover:underline hover:text-white hover:underline transform duration-200">
                                    <i className={`fa fa-shield`}/> Terms Of Service
                                    </a>
                                </Link>
                            </div>
                            <div>
                                <Link href="/privacy">
                                    <a className="text-white/100 hover:underline hover:text-white hover:underline transform duration-200">
                                    <i className={`fas fa-shield-alt`}/> Privacy Policy
                                    </a>
                                </Link>
                            </div>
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
