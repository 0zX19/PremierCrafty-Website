import Link from "next/link";
import { useEffect, useState, Fragment, useRef } from "react";
import { useRouter } from "next/router";
import { Menu, Transition } from '@headlessui/react';
import { useTheme } from 'next-themes';

const MobileNavbar = ({ open, setOpen, NavItems }) => {
    const router = useRouter();
    return <>
        <div onClick={() => setOpen(false)} className={`${open ? '' : 'hidden'} w-full h-full z-50 fixed overflow-none top-0 backdrop-blur-sm lg:hidden`} />
        <div className={`transform ${open ? '' : 'translate-x-full'} transition-all duration-300 bg-black bg-opacity-90 text-white w-80 fixed rounded-l-xl z-60 right-0 top-0 h-full lg:translate-x-full`}>
            <div className="relative w-full h-full">

                <div className="flex justify-between border-b-4 border-white/20 items-center px-5 py-4 justify-content-center">
                    <div className="flex items-center">
                        <img width="32" className="rounded-full icon-glow" src="/img/crafty.png" />
                        <p className=" font-extrabold ml-1 text-2xl">Premier Crafty</p>
                    </div>
                    <button onClick={() => setOpen(!open)}><i className="cursor-pointer fa fa-times text-xl mr-2" /></button>
                </div>
                {NavItems.filter(a => a.link).map((item, itemIndex) => (
                    <Link href={item.href} key={itemIndex}>
                        <div key={itemIndex} className={`${router.asPath === item.href ? 'bg-white bg-opacity-5' : ''} my-2 cursor-pointer p-4 opacity-75 hover:opacity-100 hover:underline transition-all duration-150 block`}>
                            <i className={`${router.asPath === item.href ? item.activeIcon : item.icon} mr-2`} />{item.name}
                        </div>
                    </Link>
                ))}
                {NavItems.filter(a => !a.link).map((item, itemIndex) => (
                    <a href={item.href} key={itemIndex}>
                        <div key={itemIndex} className={`my-2 cursor-pointer p-4 opacity-75 hover:opacity-100 hover:underline transition-all duration-150 block`}>
                            <i className={`${router.asPath === item.href ? item.activeIcon : item.icon} mr-2`} />{item.name}
                        </div>
                    </a>
                ))}
            </div>
        </div>
    </>
}
const Header = ({ $, NavItems }) => {
    const [open, setOpen] = useState(false);
    const [colors, setColors] = useState(false);
    const [isDiscovered, setIsDiscovered] = useState(false);
    const router = useRouter();
    const { theme, setTheme } = useTheme();

    const colorsThemes = [
        { id: 'violet', color: 'violet', label: 'Violet' },
        { id: 'blue', color: 'blue', label: 'Sky' },
        { id: 'emerald', color: 'emerald', label: 'Emerald' },
        { id: 'rose', color: 'rose', label: 'Rose' },
        { id: 'amber', color: 'amber', label: 'Amber' },
    ];
   
    const ChangeColor = id => {
        setTheme(id);
        setIsDiscovered(true);
    }
    
    const [hue, setHue] = useState("");
    const [banner, setBanner] = useState(false);
    useEffect(() => {
        if (typeof localStorage == "undefined") return;
        const banner = localStorage.getItem("$Award_close_banner");
        if (!banner) setBanner(true);
        const theme = localStorage.getItem("theme");
        if (theme === "violet") setHue("hue-rotate-[230deg]");
        if (theme === "blue") setHue("hue-rotate-[180deg]");
        if (theme === "emerald") setHue("hue-rotate-[70deg]");
        if (theme === "rose") setHue("hue-rotate-[330deg]");
        if (theme === "amber") setHue("");
    }, []);
    
    return (
        <>
            <header>
            <div class="text-center py-4 lg:px-4">
                <div class="p-2 bg-indigo-800 items-center text-indigo-100 leading-none md:rounded-full md:inline-flex sm:rounded-full lg:rounded-full flex lg:inline-flex" role="alert">
                    <span class="flex rounded-full md:rounded-full md:inline-flex sm:rounded-full bg-indigo-500 uppercase px-2 py-1 text-xs font-bold mr-3">New</span>
                    <span class="font-semibold mr-2 text-left flex-auto">Shop Open Order from 9.00 AM - 22.00 PM</span>
                    <svg class="fill-current opacity-75 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M12.95 10.707l.707-.707L8 4.343 6.586 5.757 10.828 10l-4.242 4.243L8 15.657l4.95-4.95z"/></svg>
                </div>
                </div>
            {/* <div role="alert" className="max-w-md mx-auto md:max-w-2xl py-2">
                <div class="bg-red-500 text-white font-bold rounded-t px-4 py-2">
                    STORE CLOSED
                </div>
                <div class="border border-t-0 border-red-400 rounded-b bg-red-100 px-4 py-3 text-red-700">
                    <p>It's closed, reopen tomorrow at 9.00 AM</p>
                </div>
                </div> */}
                <div className="max-w-7xl px-5 mx-auto py-5 flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-3">
                            <img src="/img/crafty.png" 
                                className={`
                                    rounded-full 
                                `}
                                width="48" height="48"
                            />
                            <p className="invisible md:visible text-xl text-white font-semibold">
                              <a href="/"><span className="text-amber-400">Premier Crafty</span></a>
                            </p>
                        </div>
                        <ul className="hidden lg:flex items-center space-x-4">
                            {NavItems.filter(a => a.link).map((item, itemIndex) => (
                                <li key={itemIndex}>
                                    <Link href={item.href} >
                                        <a className={`${router.asPath === item.href ? 'text-white/75 hover:text-amber-500' : 'border-black/0 text-white/75 hover:text-amber-500'} link link-underline link-underline-black transition-all duration-200 font-medium pb-3`}>
                                        <i className={`${router.asPath === item.href ? item.activeIcon : item.icon} mr-2`} /> {item.name}
                                        </a>
                                    </Link>
                                </li>
                            ))}
                            {NavItems.filter(a => !a.link).map((item, itemIndex) => (
                                <li key={itemIndex}>
                                    <a target="_blank" href={item.href} >
                                        <div className={`${router.asPath === item.href ? 'text-white/75 hover:text-amber-500' : 'border-black/0 text-white/75 hover:text-amber-500'} link link-underline link-underline-black transition-all duration-200 font-medium`}>
                                        <i className={`${router.asPath === item.href ? item.activeIcon : item.icon} mr-2`} /> {item.name}
                                        </div>
                                    </a>
                                </li>
                            ))}

                        </ul>
                    </div>
                    <div className="flex items-center space-x-2 relative">
                        <button
                            onClick={() => setOpen(!open)}
                            className="
                                bg-transparent
                                py-2
                                px-3
                                text-white
                                rounded-md
                                text-center
                                lg:hidden
                                hover:bg-amber-400 hover:bg-opacity-20
                        ">
                            <i className={`fa ${open ? 'fa-times' : 'fa-bars'} text-lg`} />
                        </button>
                        {/* <Menu as="div" className="relative text-left">
                            <div>
                                <Menu.Button>
                                    <div onClick={() => setColors(!colors)} className="bg-gradient-to-tl from-amber-500 to-amber-700 text-white w-11 h-11 rounded-xl hover:opacity-80 transition-all duration-200 relative">
                                        <div className="flex w-full h-full items-center justify-center">
                                            <i className="far fa-swatchbook text-zin-900" />
                                            {!isDiscovered && <>
                                                <div className="absolute animate-ping -top-0.5 -right-0.5 w-3 h-3 bg-gradient-to-br from-red-600 to-red-700 rounded-full" />
                                                <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-gradient-to-br from-red-600 to-red-700 rounded-full" />
                                            </>}
                                        </div>
                                    </div>
                                </Menu.Button>
                            </div>
                            <Transition
                                show={colors}
                                as={Fragment}
                                enter="transition ease-out duration-100"
                                enterFrom="transform opacity-0 scale-95"
                                enterTo="transform opacity-100 scale-100"
                                leave="transition ease-in duration-75"
                                leaveFrom="transform opacity-100 scale-100"
                                leaveTo="transform opacity-0 scale-95"
                            >
                                <Menu.Items className="absolute z-50 text-base right-0 p-1 w-56 mt-2 origin-top-right border bg-white border-black/10 dark:border-white/10 dark:bg-black rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none" static>
                                    <div className="px-1 py-2 space-y-1">
                                    {colorsThemes.map((th, thIdx) => (
                                    <Menu.Item key={thIdx}>
                                            <button
                                            onClick={() => ChangeColor(th.id)}
                                            className={`group flex rounded-md items-center w-full px-3 py-2 transition-all duration-150 ${theme === th.id ? `text-white bg-500 shadow-md shadow-violet-500/10` : 'text-black/75 dark:text-white/75 hover:text-black/100 dark:hover:text-white/100 hover:bg-gray-100/50 dark:hover:bg-gray-800/20'} `}
                                            >
                                            <div className="w-full flex items-center justify-between">
                                                <span>{th.label} </span>
                                                <i className={`${theme === th.id ? 'border-white dark:border-black' : 'border-black/0'} border-2 rounded-full fad fa-circle text-500-${String(th.color)} mr-1`}/>
                                            </div>
                                            </button>
                                    </Menu.Item>
                                    ))}
                                    </div>
                                </Menu.Items>
                            </Transition>
                        </Menu> */}
                        <Link href="https://discord.gg/jTCTEWncAD">
                            <a className="drop-shadow-md w-11 h-11 flex items-center justify-center shadow-lg gap-x-2 shadow-amber-600/20 rounded-xl py-2.5 font-medium px-7 bg-gradient-to-tl from-amber-500 to-amber-700 text-white hover:opacity-80 transition-all duration-200 relative">
                            <i className="fa-brands fa-discord text-zin-900"/>
                            </a>
                        </Link>
                        <Link href="https://www.paypal.com/paypalme/andrih1997">
                            <a className="drop-shadow-md w-11 h-11 flex items-center justify-center shadow-lg gap-x-2 shadow-amber-600/20 rounded-xl py-2.5 font-medium px-7 bg-gradient-to-tl from-amber-500 to-amber-700 text-white hover:opacity-80 transition-all duration-200 relative">
                            <i className="fa-brands fa-paypal text-zin-900"/>
                            </a>
                        </Link>
                        <Link href="/FAQs">
                            <a className="drop-shadow-md w-11 h-11 flex items-center justify-center shadow-lg gap-x-2 shadow-amber-600/20 rounded-xl py-2.5 font-medium px-7 bg-gradient-to-tl from-amber-500 to-amber-700 text-white hover:opacity-80 transition-all duration-200 relative">
                            <i className="fa fa-question-circle text-zin-900"/>
                            </a>
                        </Link>
                    </div>
                </div>
            </header>
            
            <MobileNavbar open={open} setOpen={setOpen} NavItems={NavItems} Menu={() => setOpen(!open)} />
        </>
    );
};

export default Header;
