import Link from "next/link";
import { Menu } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/solid';
import Tippy from '@tippyjs/react';

export default function Footer() {

    return (
        <>
            <footer className="py-10">
                <div className="pt-10 mx-auto">
                    <div className="lg:grid lg:grid-cols-6 gap-20">
                        <div className="col-span-3">
                            <div className="flex items-center space-x-5">
                                <img src="https://cdn.discordapp.com/attachments/922681442885054565/992684405795594290/1647036279919.png" className="rounded-full w-12" />
                                <p className="font-semibold text-xl text-white">Powered By Premier Crafty</p>
                            </div>
                        </div>
                        <div className="col-span-1">
                            <p className="text-white font-medium mt-3 sm:mt-0 sm:mb-3">LINKS</p>
                            <div>
                                <Link href="https://top.gg/bot/797688230869991456/vote">
                                    <a className="text-white/40 hover:text-white hover:underline transform duration-200">
                                    <i className={`fas fa-vote-yea`} /> Vote Bot
                                    </a>
                                </Link>
                            </div>
                            <div>
                                <a href="https://discord.gg/kyGRVPh4xs" target="_blank" className="text-white/40 hover:text-white hover:underline transform duration-200">
                                <i className={`fa fa-share-alt`} /> Support Server
                                </a>
                            </div>
                            <div>
                                <a href="https://discord.com/api/oauth2/authorize?client_id=797688230869991456&permissions=1101725223184&scope=bot%20applications.commands" target="_blank" className="text-white/40 hover:text-white hover:underline transform duration-200">
                                <i className={`fas fa-robot`} /> Invite Bot
                                </a>
                            </div>
                        </div>
                        <div className="col-span-1">
                            <p className="text-white font-medium mt-3 sm:mt-0 sm:mb-3">Media</p>
                            <div>
                                <Link href="https://instagram.com/andrih_19/">
                                    <a className="text-white/40 hover:text-white hover:underline transform duration-200">
                                    <i className={`fa-brands fa-instagram`}/> Instagram
                                    </a>
                                </Link>
                            </div>
                            <div>
                                <Link href="https://github.com/andrihermawan1997">
                                    <a className="text-white/40 hover:text-white hover:underline transform duration-200">
                                    <i className={`fa-brands fa-github`}/> Github
                                    </a>
                                </Link>
                            </div>
                        </div>
                        <div className="col-span-1">
                            <p className="text-white font-medium mt-3 sm:mt-0 sm:mb-3">LEGAL</p>
                            <div>
                                <Link href="/tos">
                                    <a className="text-white/40 hover:text-white hover:underline transform duration-200">
                                    <i className={`fa fa-shield`}/> Terms Of Service
                                    </a>
                                </Link>
                            </div>
                            <div>
                                <Link href="/privacy">
                                    <a className="text-white/40 hover:text-white hover:underline transform duration-200">
                                    <i className={`fas fa-shield-alt`}/> Privacy Policy
                                    </a>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="mt-10 grid content-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                        <p className="text-white text-center sm:text-left text-opacity-50">
                        Copyright &copy; {new Date().getFullYear()} Haruka.
                        All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
};
