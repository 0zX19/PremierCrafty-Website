"use client";

import colorsThemes from "@/lib/list/list_colors";
import NavItems from "@/lib/list/list_menu";
import { cn } from "@/lib/utils";
import Tippy from "@tippyjs/react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { FaBars, FaCircle, FaTimes } from "react-icons/fa";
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
import NewsBannerClient from "./News";

export default function Navbar() {
  const router = useRouter();
  const path = usePathname();

  const { theme, setTheme } = useTheme();

  const [open, setOpen] = useState(false);

  const [dropDownOpen, setDropDownOpen] = useState(false);
  const [dropDownSelecting, setDropDownSelecting] = useState(false);

  const ChangeColor = (id) => {
    setTheme(id);
  };

  return (
    <header className="drop-blur-md fixed top-0 z-50 my-auto mb-1 w-full bg-black/20 shadow-md backdrop-blur-md">
      <NewsBannerClient
        id="-d-1-"
        animationClick
      >
        <Link href="/product">
          <div
            className="inline-flex items-center rounded-full bg-color_custom-800 p-2 leading-none text-gray-50 hover:bg-color_custom-700"
            role="alert"
          >
            <span className="mr-3 flex rounded-full bg-color_custom-500 px-2 py-1 text-xs font-bold uppercase">
              New
            </span>
            <span className="mr-2 flex-auto text-left font-semibold">
              Restricted stock! Buy now before it runs out!
            </span>
            <svg
              className="h-4 w-4 fill-current opacity-75"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M12.95 10.707l.707-.707L8 4.343 6.586 5.757 10.828 10l-4.242 4.243L8 15.657l4.95-4.95z" />
            </svg>
          </div>
        </Link>
      </NewsBannerClient>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <Link
              href="/"
              className="flex items-center space-x-3 text-center"
            >
              <Image
                alt=""
                src="/img/crafty.webp"
                className="h-12 w-12 rounded-full"
                width="500"
                height="500"
                href="/"
              />
              <div className="flex">
                <h1 className="leading-tighter font-extrabold tracking-tighter text-white md:text-lg md:text-white lg:text-3xl lg:text-white">
                  Premier{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                    Crafty
                  </span>
                </h1>
              </div>
            </Link>
          </div>
        </div>

        <div className="relative flex items-center space-x-1">
          <ul className="relative flex flex-row items-center gap-1 space-x-3 pr-2">
            <Tippy
              content="Contact Us"
              animation="fade"
              arrow={false}
            >
              <li className="relative hidden h-10 w-10 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 py-2.5 font-medium text-white shadow-lg shadow-color_custom-600/20 drop-shadow-md transition-all duration-200 custom_navbar_3:flex">
                <Link href="/contactus">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                    className={`h-6 w-6 cursor-pointer`}
                  >
                    <path d="M8.625 9.75a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                  </svg>
                </Link>
              </li>
            </Tippy>

            <li className="relative hidden h-10 w-10 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 py-2.5 font-medium text-white shadow-lg shadow-color_custom-600/20 drop-shadow-md transition-all duration-200 custom_navbar_3:flex">
              <Tippy
                content="Premier Crafty"
                animation="fade"
                arrow={false}
              >
                <Link
                  target="_blank"
                  href="https://discord.gg/jTCTEWncAD"
                >
                  <Image
                    alt=""
                    width="24"
                    height="24"
                    src="/img/discord.webp"
                    className={`h-6 w-6 cursor-pointer`}
                  />
                </Link>
              </Tippy>
            </li>

            <li className="relative hidden h-10 w-10 cursor-pointer items-center justify-center gap-x-2 rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 py-2.5 font-medium text-white shadow-lg shadow-color_custom-600/20 drop-shadow-md transition-all duration-200 hover:opacity-80 custom_navbar_1:flex">
              <Tippy
                content="FAQS"
                animation="fade"
                arrow={false}
              >
                <Link href="/faq">
                  <Image
                    alt=""
                    width="24"
                    height="24"
                    src="/img/question.webp"
                    className={`h-6 w-6 cursor-pointer`}
                  />
                </Link>
              </Tippy>
            </li>

            <li>
              <DropdownMenu
                modal={false}
                open={dropDownOpen}
                onOpenChange={(value) => {
                  !dropDownSelecting && setDropDownOpen(value);
                }}
              >
                <DropdownMenuTrigger className="relative min-w-3 text-left transition-all duration-200">
                  <div className="relative h-10 w-10 flex-none rounded-xl bg-gradient-to-tl from-color_custom-500 to-color_custom-700 text-white hover:opacity-80">
                    <Tippy
                      animation="fade"
                      content={"Change Colors"}
                      arrow={true}
                    >
                      <div className="flex h-full w-full items-center justify-center">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="h-6 w-6 cursor-pointer"
                        >
                          <path
                            fillRule="evenodd"
                            d="M2.25 4.125c0-1.036.84-1.875 1.875-1.875h5.25c1.036 0 1.875.84 1.875 1.875V17.25a4.5 4.5 0 1 1-9 0V4.125Zm4.5 14.25a1.125 1.125 0 1 0 0-2.25 1.125 1.125 0 0 0 0 2.25Z"
                            clipRule="evenodd"
                          />
                          <path d="M10.719 21.75h9.156c1.036 0 1.875-.84 1.875-1.875v-5.25c0-1.036-.84-1.875-1.875-1.875h-.14l-8.742 8.743c-.09.089-.18.175-.274.257ZM12.738 17.625l6.474-6.474a1.875 1.875 0 0 0 0-2.651L15.5 4.787a1.875 1.875 0 0 0-2.651 0l-.1.099V17.25c0 .126-.003.251-.01.375Z" />
                        </svg>
                      </div>
                    </Tippy>
                  </div>
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  onMouseLeave={() =>
                    dropDownSelecting && setDropDownSelecting(false)
                  }
                  onMouseEnter={() =>
                    !dropDownSelecting && setDropDownSelecting(true)
                  }
                  className="border-gray-800 bg-gray-950 text-gray-50"
                >
                  <div className="w-52 space-y-1 px-1 py-2">
                    {colorsThemes.map(({ color, id, label }, index) => {
                      return (
                        <DropdownMenuItem
                          key={index}
                          onClick={() => ChangeColor(id)}
                          className={cn(
                            "group flex w-full cursor-pointer items-center rounded-md px-3 py-2 text-gray-50 transition-all duration-150 focus:bg-gray-800 focus:text-gray-50",
                            theme === id
                              ? "bg-color_custom-900 focus:bg-color_custom-900 dark:focus:bg-color_custom-900"
                              : "",
                          )}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span className="font-sans">{label}</span>
                            <FaCircle
                              className={cn(
                                `mr-1 rounded-full`,
                                `text-500-${color}`,
                              )}
                            />
                          </div>
                        </DropdownMenuItem>
                      );
                    })}
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>

            <li>
              <Sheet
                open={open}
                modal
                onOpenChange={setOpen}
                key={"top"}
              >
                <SheetTrigger
                  className="text-semibold ml-2 items-center"
                  asChild
                >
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

                <SheetContent
                  className="border-gray-900 bg-gray-900 text-white"
                  side={"left"}
                >
                  <SheetHeader>
                    <SheetTitle className="flex border-b-4 border-white/20 px-5 py-4">
                      <div className="flex items-center">
                        <Image
                          alt=""
                          href="/"
                          width="33"
                          height="33"
                          className="icon-glow mr-2 rounded-full"
                          src="/img/crafty.webp"
                        />

                        <h1 className="ml-1 text-lg font-extrabold text-white">
                          Premier{" "}
                          <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                            Crafty
                          </span>
                        </h1>
                      </div>
                    </SheetTitle>

                    <SheetDescription className="rounded-lg text-lg">
                      <div className="h-full w-full space-y-2">
                        {NavItems.filter((a) => a.link).map(
                          (item, itemIndex) => {
                            return (
                              <div
                                key={itemIndex}
                                className={cn(
                                  "flex cursor-pointer items-center justify-between rounded-lg px-2 transition-all duration-150 hover:bg-teal-400 hover:bg-opacity-5 hover:text-white/100",
                                  path === item.href
                                    ? "bg-teal-400 bg-opacity-5 text-white/100"
                                    : "text-white/75",
                                )}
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
                          },
                        )}
                      </div>
                    </SheetDescription>
                  </SheetHeader>
                </SheetContent>
              </Sheet>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
