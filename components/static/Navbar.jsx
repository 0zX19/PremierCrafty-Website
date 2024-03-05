"use client";

import NavItems from "@/lib/list_menu";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { buttonVariants } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";

const colorsThemes = [
  { id: "violet", color: "violet", label: "Violet" },
  { id: "blue", color: "blue", label: "Sky" },
  { id: "emerald", color: "emerald", label: "Emerald" },
  { id: "rose", color: "rose", label: "Rose" },
  { id: "amber", color: "amber", label: "Amber" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();

  const [open, setOpen] = useState(false);
  const [colors, setColors] = useState(false);
  const [isDiscovered, setIsDiscovered] = useState(false);

  const [dropDownOpen, setDropDownOpen] = useState(false);
  const [dropDownSelecting, setDropDownSelecting] = useState(false);

  const ChangeColor = (id) => {
    setTheme(id);
    setIsDiscovered(true);
  };

  return (
    <header className="sticky top-0 z-50 bg-black/10 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Link href="/" className="flex items-center space-x-3 text-center">
              <Image
                alt=""
                src="/img/crafty.png"
                className="h-12 w-12 rounded-full"
                width="1000"
                height="1000"
                href="/"
              />
              <div className="flex lg:hidden">
                <h1 className="leading-tighter md:text-md text-lg font-extrabold tracking-tighter text-white">
                  Premier{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                    Crafty
                  </span>
                </h1>
              </div>
            </Link>

            <nav className="hidden items-center pl-4 lg:flex">
              <ul className="flex space-x-6">
                {NavItems.filter((a) => a.link).map((item, itemIndex) => (
                  <Link key={itemIndex} href={item.href}>
                    <li className="link_underline_animation font-sans font-semibold tracking-[0.4px] after:bg-color_custom-800 hover:text-gray-200">
                      {item.name}
                    </li>
                  </Link>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="relative flex items-center space-x-1">
          <ul className="relative flex flex-row items-center gap-1 space-x-3 pr-2">
            <li className="relative hidden h-11  w-11 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 py-2.5 font-medium text-white shadow-lg shadow-color_custom-600/20 drop-shadow-md transition-all duration-200 hover:opacity-80 custom_navbar_3:flex">
              <Link href="https://discord.gg/jTCTEWncAD">
                <Image
                  alt=""
                  width="24"
                  height="24"
                  src="/img/discord.png"
                  className={`h-6 w-6 cursor-pointer`}
                />
              </Link>
            </li>

            <li className="relative hidden h-11  w-11 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 py-2.5 font-medium text-white shadow-lg shadow-color_custom-600/20 drop-shadow-md transition-all duration-200 hover:opacity-80 custom_navbar_2:flex">
              <Link href="https://www.paypal.com/paypalme/andrih1997">
                <Image
                  alt=""
                  width="24"
                  height="24"
                  src="/img/paypalnew.png"
                  className={`h-6 w-6 cursor-pointer`}
                />
              </Link>
            </li>

            <li className="relative hidden h-11  w-11 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 py-2.5 font-medium text-white shadow-lg shadow-color_custom-600/20 drop-shadow-md transition-all duration-200 hover:opacity-80 custom_navbar_1:flex">
              <Link href="/faq">
                <Image
                  alt=""
                  width="24"
                  height="24"
                  src="/img/question.png"
                  className={`h-6 w-6 cursor-pointer`}
                />
              </Link>
            </li>
          </ul>

          <DropdownMenu
            modal={false}
            open={dropDownOpen}
            onOpenChange={(value) => {
              !dropDownSelecting && setDropDownOpen(value);
            }}
          >
            <DropdownMenuTrigger className="relative min-w-3 text-left transition-all duration-200">
              <div className="relative h-11 w-11 flex-none rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 text-white hover:opacity-80">
                <div className="flex h-full w-full items-center justify-center">
                  <Image
                    alt=""
                    width="24"
                    height="24"
                    src="/img/swatchbook.png"
                    className={`h-6 w-6 cursor-pointer`}
                  />
                </div>
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              onMouseLeave={() => setDropDownSelecting(false)}
              onMouseEnter={() => setDropDownSelecting(true)}
            >
              <div className="w-52 space-y-1 px-1 py-2">
                {colorsThemes.map((th, index) => {
                  return (
                    <DropdownMenuItem
                      key={index}
                      onClick={() => ChangeColor(th.id)}
                      className={`group flex w-full cursor-pointer items-center rounded-md px-3 py-2 transition-all duration-150 ${
                        theme === th.id
                          ? `bg-500 text-white shadow-md shadow-violet-500/10`
                          : "text-black/75 hover:bg-gray-800/20 hover:text-black/100 dark:text-white/75 dark:hover:bg-gray-800/20 dark:hover:text-white/100"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span>{th.label}</span>
                        <div
                          className={`${
                            theme === th.id
                              ? "border-white dark:border-black"
                              : "border-black/0"
                          } fad fa-circle rounded-full text-500-${String(
                            th.color,
                          )} mr-1`}
                        />
                      </div>
                    </DropdownMenuItem>
                  );
                })}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <Sheet
            open={open}
            onOpenChange={(value) => {
              setOpen(value);
            }}
          >
            <SheetTrigger className="text-semibold flex items-center pl-6 lg:hidden">
              <div className="relative flex h-11 w-11 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 py-2.5 font-medium text-white shadow-lg shadow-color_custom-600/20 drop-shadow-md transition-all duration-200 hover:opacity-80">
                <div className="rounded-md bg-transparent px-2 py-2 text-center text-white">
                  {open ? (
                    <FaTimes className="text-lg" />
                  ) : (
                    <FaBars className="text-lg" />
                  )}
                </div>
              </div>
            </SheetTrigger>

            <SheetContent className="border-0">
              <SheetHeader>
                <SheetTitle className="flex  border-b-4 border-white/20 px-5 py-4">
                  <div className="flex items-center">
                    <Image
                      alt=""
                      href="/"
                      width="33"
                      height="33"
                      className="icon-glow mr-2 rounded-full"
                      src="/img/crafty.png"
                    />

                    <h1 className="ml-1 text-lg font-extrabold">
                      Premier{" "}
                      <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                        Crafty
                      </span>
                    </h1>
                  </div>
                </SheetTitle>
                <SheetDescription className="rounded-lg text-lg">
                  <div className="relative h-full w-full">
                    {NavItems.filter((a) => a.link).map((item, itemIndex) => {
                      return (
                        <div
                          key={itemIndex}
                          className="flex cursor-pointer items-center justify-between rounded-lg px-2 transition-all duration-150 hover:bg-teal-400 hover:bg-opacity-5 hover:text-white/100"
                          onClick={() => {
                            router.push(item.href);
                            setTimeout(() => setOpen(false), 100);
                          }}
                        >
                          <div
                            key={itemIndex}
                            className={`z-50 block w-max cursor-pointer p-4 font-semibold opacity-75 transition-all duration-150 hover:opacity-100`}
                          >
                            {item.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </SheetDescription>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
