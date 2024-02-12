import Link from "next/link";
import Tippy from '@tippyjs/react';

export default function Footer() {

    return (
        <>
            <footer className="mx-auto py-10 pt-10 lg:pt-10 sm:pt-10 md:pt-10 pb-15 lg:pb-15 sm:pb-15 md:pb-10">
            <div class="bg-indigo-900 text-center py-4 lg:px-4 max-w-md mx-auto md:max-w-2xl py-2">
                <div class="p-2 bg-indigo-800 items-center text-indigo-100 leading-none lg:rounded-full flex lg:inline-flex" role="alert">
                    <span class="flex rounded-full bg-indigo-500 uppercase px-2 py-1 text-xs font-bold mr-3">News</span>
                    <span class="font-semibold mr-2 text-left flex-auto">Shop Open Order from 9.00 AM - 22.00 PM</span>
                    <svg class="fill-current opacity-75 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M12.95 10.707l.707-.707L8 4.343 6.586 5.757 10.828 10l-4.242 4.243L8 15.657l4.95-4.95z"/></svg>
                </div>
                </div>
                <div className="pt-10 mx-auto md:mx-auto">
                    <div className="mx-auto md:mx-auto grid grid-cols-2 gap-x-11 gap-y-11 md:grid-cols-5 lg:grid-cols-4">
                        <div className="col-span-2">
                            <div className="flex items-center space-x-6">
                                <img src="/img/crafty.png" className="rounded-full w-12" />
                                <p className="font-bold text-lg text-white">Premier Crafty</p>
                            </div>
                        </div>
                        <div className="col-span-1">
                            <p className="bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-transparent mb-4 font-bold text-lg mt-3 sm:mt-0 sm:mb-3">Company</p>
                            <div>
                            <Link href="/ourbot">
                                <a className="text-white hover:underline text-lg font-medium">Our Bots</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="/">
                                <a className="text-white hover:underline text-lg font-medium">Bot Cathy</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="/staff">
                                <a className="text-white hover:underline text-lg font-medium">Staff & Teams</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="/review">
                                <a className="text-white hover:underline text-lg font-medium">Review</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="/product">
                               <a className="text-white hover:underline text-lg font-medium">Product</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="/gallery">
                                <a className="text-white hover:underline text-lg font-medium">Gallery</a>
                            </Link>
                            </div>
                        </div>
                        <div className="col-span-1">
                            <p className="bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-transparent mb-4 font-bold text-lg mt-3 sm:mt-0 sm:mb-3">Legal</p>
                            <div>
                            <Link href="/privacy">
                                <a className="text-white hover:underline text-lg font-medium">Privacy Policy</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="/tos">
                                <a className="text-white hover:underline text-lg font-medium">Terms Of Service</a>
                            </Link>
                            </div>
                        </div>
                        <div className="col-span-1">
                            <p className="bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-transparent mb-4 font-bold text-lg mt-3 sm:mt-0 sm:mb-3">Our Bots</p>
                            <div>
                            <Link href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot">
                                <a className="text-white hover:underline text-lg font-medium">Cathy</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="https://discord.com/api/oauth2/authorize?client_id=797688230869991456&permissions=1101725223184&scope=bot%20applications.commands">
                                <a className="text-white hover:underline text-lg font-medium">Haruka</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="https://discord.com/api/oauth2/authorize?client_id=944291538542940203&permissions=2196884800&scope=bot%20applications.commands">
                                <a className="text-white hover:underline text-lg font-medium">Haruka Music</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="https://discord.com/api/oauth2/authorize?client_id=1048836503054327848&permissions=3524608&scope=bot">
                                <a className="text-white hover:underline text-lg font-medium">Music Station 🎧</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="https://discord.com/api/oauth2/authorize?client_id=1043097465236238377&permissions=36964352&scope=bot">
                                <a className="text-white hover:underline text-lg font-medium">Music Station 1</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="https://discord.com/api/oauth2/authorize?client_id=1043099317801603112&permissions=37079040&scope=bot">
                                <a className="text-white hover:underline text-lg font-medium">Music Station 2</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="https://discord.com/api/oauth2/authorize?client_id=1019882909634666516&permissions=1515015630199&scope=applications.commands%20bot">
                                <a className="text-white hover:underline text-lg font-medium">Callista</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot">
                                <a className="text-white hover:underline text-lg font-medium">Amber Na</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="https://discord.com/api/oauth2/authorize?client_id=1092311221476266004&permissions=2147483656&scope=bot">
                                <a className="text-white hover:underline text-lg font-medium">Erina</a>
                            </Link>
                            </div>
                        </div>
                        <div className="col-span-1">
                            <p className="bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-transparent mb-4 font-bold text-lg mt-3 sm:mt-0 sm:mb-3">Help And Support</p>
                            <div>
                            <Link href="/contact">
                                <a className="text-white hover:underline text-lg font-medium">Contact Us</a>
                            </Link>
                            </div>
                            <div>
                            <Link href="/FAQs">
                                <a className="text-white hover:underline text-lg font-medium">FAQs</a>
                            </Link>
                            </div>
                        </div>
                        <div className="col-span-2">
                            <p className="bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-transparent mb-4 font-bold text-lg mt-3 sm:mt-0 sm:mb-3">About Premier Crafty</p>
                            <div>
                            <p className="animateHeader text-white text-xl font-semibold mt-3 text-left text-wrap"> 
                            Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide.
                            </p>
                            </div>
                        </div>
                        <div className="col-span-2">
                            <p className="bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-transparent mb-4 font-bold text-lg mt-3 sm:mt-0 sm:mb-3">Accepted Payment Method</p>
                            <div>
                            <div className="grid-cols-6 flex-row md:flex justify-center items-center flex w-full h-full mt-2 mb-4 -mx-2">
                                <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                                <Tippy content={`083 114 398 015`} animation="shift-away" arrow={false}>
                                <a >
                                <img width="95" className="rounded-lg" src="/img/logo dana.png"/>
                                </a>
                                </Tippy>
                                </div>
                                <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                                <Tippy content={`083 114 398 015`} animation="shift-away" arrow={false}>
                                <a >
                                <img width="95" className="rounded-lg" src="/img/logo gopay.png"/>
                                </a>
                                </Tippy>
                                </div>
                                <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                                <Tippy content={`9000044146521 a/n Putu Merta Perdana`} animation="shift-away" arrow={false}>
                                <a >
                                <img width="95" className="rounded-lg" src="/img/logomandi.png"/>
                                </a>
                                </Tippy>
                                </div>
                                <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                                <Tippy  content={`andrih1997`} animation="shift-away" arrow={false}>
                                <a target="_blank" href="https://www.paypal.com/paypalme/andrih1997">
                                <img width="95" className="rounded-lg" src="/img/paypal.png"/>
                                </a>
                                </Tippy>
                                </div>
                                <div className="basis-1/4 md:basis-1/3 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                                <Tippy  content={`08886934142`} animation="shift-away" arrow={false}>
                                <a>
                                <img width="95" className="rounded-lg" src="/img/logo ovo.png"/>
                                </a>
                                </Tippy>
                                </div>
                                <div className="basis-1/4 bg-blue-100 hover:bg-blue-100 transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 mx-2 rounded-lg items-center justify-center flex p-2 shadow-md">
                                <Tippy  content={`8550418127 a/n Indri Cahyani`} animation="shift-away" arrow={false}>
                                <a>
                                <img width="95" className="rounded-lg" src="/img/bca.png"/>
                                </a>
                                </Tippy>
                                </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-10 grid content-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                        <p className="text-white text-center sm:text-left text-opacity-50">
                        Copyright &copy; {new Date().getFullYear()} <a href="https://discord.gg/CV5WQuWf9G" className="text-purple-600 hover:underline dark:text-purple-500">Premier Crafty</a>. All rights reserved.
                        </p>
                        <div className="hidden md:flex items-center justify-center">
                            <div>
                            <ul class="text-gray-600 dark:text-gray-400">
                                <li>
                                <Link target="_blank" href="https://instagram.com/premiercrafty/">
                                    <a className="hover:underline text-lg font-medium"><i className={`transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-instagram fa-lg text-white`} /></a>
                                </Link>
                                <Link target="_blank" href="https://discord.gg/CV5WQuWf9G">
                                    <a className="ps-8 hover:underline text-lg font-medium"><i className={`transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-discord fa-lg text-white`} /></a>
                                </Link>
                                <Link target="_blank" href="mailto:chevlax.ab@gmail.com">
                                    <a className="ps-8 hover:underline text-lg font-medium"><i className={`transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-google fa-lg text-white`} /></a>
                                </Link>
                                <Link target="_blank" href="https://www.paypal.com/paypalme/andrih1997">
                                    <a className="ps-8 hover:underline text-lg font-medium"><i className={`transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-paypal fa-lg text-white`} /></a>
                                </Link>
                                <Link target="_blank" href="https://github.com/0zX19">
                                    <a className="ps-8 hover:underline text-lg font-medium"><i className={`transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 fa-brands fa-github fa-lg text-white`} /></a>
                                </Link>
                                </li>
                                </ul>
                            </div>
                        </div>
                        <p className="text-white text-center sm:text-right text-opacity-50">
                            Created by: <a href="https://github.com/0zX19" className="text-cyan-400">Andri Hermawan</a>
                        </p>
                    </div>
                </div>
            </footer>
        </>
    );
};