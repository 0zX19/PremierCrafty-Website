"use client";

import NavItems from "@/lib/list/list_menu";
import paymentMethods from "@/lib/list_footer/list_payment_method";
import SocialMedia from "@/lib/list_footer/list_social_media";
import Tippy from "@tippyjs/react";
import Image from "next/image";
import Link from "next/link";

const Navitemsfilter = NavItems.filter((a) => a.main !== true);

/**
 * @param {{userBot:{}[];userCreateBy:{}[]}} param0
 * @returns
 */
export default function FooterClient({ userBot, userCreateBy }) {
  return (
    <footer className="pb-15 drop-blur-md lg:pb-15 sm:pb-15 mx-auto w-full bg-gradient-to-br from-neutral-900 to-neutral-900 p-3 px-8 py-10 pt-10 backdrop-blur-md sm:pt-10 md:pb-10 md:pt-10 lg:pt-10">
      <div className="mx-auto pt-5 md:mx-auto">
        <div className="mx-auto grid grid-cols-1 gap-x-11 gap-y-11 md:mx-auto md:grid-cols-6 lg:grid-cols-4">
          <div className="col-span-2">
            <div className="flex items-center space-x-5">
              <Image
                alt=""
                width="428"
                height="128"
                src="/img/crafty.webp"
                className="w-12 rounded-full lg:max-w-20"
              />
              <span className="text-xl font-bold text-white lg:text-2xl">
                Premier{" "}
                <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                  Crafty
                </span>
              </span>
            </div>
            <div className="copyright text-md mt-5 font-semibold text-white opacity-75 lg:text-xl">
              Copyright &copy; {new Date().getFullYear()}{" "}
              <Link
                href="https://discord.gg/CV5WQuWf9G"
                target="_blank"
                className="text-blue-400"
              >
                Premier Crafty{" "}
              </Link>
              . All rights reserved.
            </div>
          </div>

          <div className="col-span-1">
            <span className="mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-xl font-bold text-transparent sm:mb-3 sm:mt-0">
              Company
            </span>
            <ul className="mt-4 space-y-2">
              {Navitemsfilter.filter((a) => a.link).map(({ href, name }, i) => {
                return (
                  <li
                    key={i}
                    className="text-lg font-semibold text-white opacity-75"
                  >
                    <Link
                      href={href}
                      key={i}
                    >
                      <span>{name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-span-1">
            <span className="mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-xl font-bold text-transparent sm:mb-3 sm:mt-0">
              Legal
            </span>

            <ul className="mt-4 space-y-2">
              <li className="text-lg font-medium text-white opacity-75">
                <Link href="/privacy">
                  <span>Privacy Policy</span>
                </Link>
              </li>

              <li className="text-lg font-medium text-white opacity-75">
                <Link href="/tos">
                  <span>Terms Of Service</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <span className="mb-4 mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-xl font-bold text-transparent sm:mb-3 sm:mt-0">
              Our Bots
            </span>

            <ul className="mt-4 space-y-2">
              {userBot.map((bot, i) => {
                return (
                  <li
                    key={i}
                    className="text-lg font-semibold text-white opacity-75"
                  >
                    <Link
                      href={bot.invite}
                      target="_blank"
                    >
                      <span>{bot.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="col-span-1">
            <span className="mb-4 mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-xl font-bold text-transparent sm:mb-3 sm:mt-0">
              Help And Support
            </span>

            <ul className="mt-4 space-y-2">
              <li className="text-lg font-semibold text-white opacity-75">
                <Link href="/contactus">
                  <span>Contact Us</span>
                </Link>
              </li>
              <li className="text-lg font-semibold text-white opacity-75">
                <Link href="/faq">
                  <span>FAQs</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2">
            <span className="mb-4 mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-xl font-bold text-transparent sm:mb-3 sm:mt-0">
              About Premier Crafty
            </span>

            <p className="animateHeader mt-3 text-wrap text-left text-xl font-semibold text-white opacity-75">
              Premier Crafty is a Market Server for your discord server and user
              needs, we also provide other services such as Top Up Diamond
              Mobile Legend and Premium App, please check the Product Category
              to see some of the services we provide.
            </p>
          </div>

          <div className="col-span-2">
            <span className="mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-xl font-bold text-transparent sm:mb-3 sm:mt-0">
              Accepted Payment Method
            </span>

            <div className="grid h-full w-full grid-cols-3 items-center justify-center gap-2 sm:grid-cols-7">
              {paymentMethods.map(({ content, image }, i) => {
                return (
                  <div
                    key={i}
                    className="flex aspect-video items-center justify-center rounded-lg bg-blue-200 p-2 hover:bg-indigo-100"
                  >
                    <Image
                      alt={image + "_image"}
                      height="128"
                      width="128"
                      src={image}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="col-span-2">
            <span className="mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-xl font-bold text-transparent sm:mb-3 sm:mt-0">
              Social Media
            </span>

            <div className="grid h-full w-full grid-cols-3 items-center justify-center gap-2 sm:grid-cols-7">
              {SocialMedia.map(({ content: content2, image, link }, index) => {
                return (
                  <Tippy
                    key={index}
                    content={content2}
                    animation="shift-away"
                    arrow={true}
                  >
                    <div className="flex aspect-video items-center justify-center rounded-lg bg-blue-200 p-2 hover:bg-indigo-100">
                      <Link
                        target="_blank"
                        href={link}
                        key={index}
                      >
                        <Image
                          alt="content"
                          width={128}
                          height={128}
                          src={image}
                          className={`fa-lg h-10 w-10 text-white`}
                        />
                      </Link>
                    </div>
                  </Tippy>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-1 content-center sm:grid-cols-2">
        <div className="justify-items-start">
          <h1 className="mt-4 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-xl font-bold text-transparent sm:mb-3 sm:mt-0">
            Created by our team{" "}
          </h1>
          <div className="relative mt-3 flex gap-4 space-x-1">
            {userCreateBy.map(({ link, name, avatar }, i) => {
              return (
                <Link
                  target="_blank"
                  href={link}
                  key={i}
                >
                  <Tippy
                    content={name}
                    animation="shift-away"
                    arrow={true}
                  >
                    <Image
                      alt=""
                      width="428"
                      height="128"
                      src={avatar}
                      unoptimized
                      priority
                      className="lg:max-w-22 w-12 rounded-full"
                    />
                  </Tippy>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
