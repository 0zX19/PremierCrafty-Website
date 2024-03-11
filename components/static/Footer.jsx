import NavItems from "@/lib/list_menu";
import botsFilter from "@/lib/list_ourbot";
import Tippy from "@tippyjs/react";
import Image from "next/image";
import Link from "next/link";
import SocialMedia from "@/lib/ListFooter/list_social_media";
import paymentMethods from "@/lib/ListFooter/list_payment_method";

const NavItemsFilter = NavItems.filter((a) => a.name !== "Home");

export default function Footer() {
  return (
    <footer className="pb-15 lg:pb-15 sm:pb-15 mx-auto w-full p-10 py-10 pt-10 sm:pt-10 md:pb-10 md:pt-10 lg:pt-10">
      <div className="mx-auto pt-10 md:mx-auto">
        <div className="mx-auto grid grid-cols-2 gap-x-11 gap-y-11 md:mx-auto md:grid-cols-5 lg:grid-cols-4">
          <div className="col-span-2">
            <div className="flex items-center space-x-5">
              <Image
                alt=""
                width="428"
                height="128"
                src="/img/crafty.png"
                className="w-12 rounded-full lg:max-w-20"
              />
              <span className="text-xl font-bold text-white lg:text-2xl">
                Premier{" "}
                <div className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                  Crafty
                </div>
              </span>
            </div>

            <div className="col-span-1">
              <span className="mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Company
              </span>
              <ul className="mt-4 space-y-2">
                {NavItemsFilter.filter((a) => a.link).map(
                  ({ href, name }, i) => {
                    return (
                      <Link href={href} key={i}>
                        <li className="text-lg font-semibold text-white">
                          <span>{name}</span>
                        </li>
                      </Link>
                    );
                  },
                )}
              </ul>
            </div>

            <div className="col-span-1">
              <span className="mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Legal
              </span>

              <ul className="mt-4 space-y-2">
                <Link href="/privacy">
                  <li className="text-lg  font-medium text-white">
                    <span>Privacy Policy</span>
                  </li>
                </Link>

                <Link href="/tos">
                  <li className="text-lg font-medium text-white">
                    <span>Terms Of Service</span>
                  </li>
                </Link>
              </ul>
            </div>

            <div className="col-span-1">
              <span className="mb-4 mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Our Bots
              </span>

              <ul className="mt-4 space-y-2">
                {botsFilter.map((bot, index) => {
                  return (
                    <Link href={bot.invite} key={index}>
                      <li className="text-lg font-semibold text-white">
                        <span>{bot.name}</span>
                      </li>
                    </Link>
                  );
                })}
              </ul>
            </div>

            <div className="col-span-1">
              <span className="mb-4 mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Help And Support
              </span>

              <ul className="mt-4 space-y-2">
                <Link href="/contactus">
                  <li className="text-lg font-semibold text-white">
                    <span>Contact Us</span>
                  </li>
                </Link>
                <Link href="/faq">
                  <li className="text-lg font-semibold text-white">
                    <span>FAQs</span>
                  </li>
                </Link>
              </ul>
            </div>

            <div className="col-span-2">
              <span className="mb-4 mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                About Premier Crafty
              </span>

              <p className="animateHeader mt-3 text-wrap text-left text-xl font-semibold text-white">
                Premier Crafty is a Market Server for your discord server and
                user needs, we also provide other services such as Top Up
                Diamond Mobile Legend and Premium App, please check the Product
                Category to see some of the services we provide.
              </p>
            </div>

            <div className="col-span-2">
              <span className="mt-3 bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Accepted Payment Method
              </span>

              <div className="grid h-full w-full grid-cols-3 items-center justify-center gap-2 sm:grid-cols-6">
                {paymentMethods.map(({ content, image }, i) => {
                  return (
                    <div
                      key={i}
                      className="flex aspect-video items-center justify-center rounded-lg bg-blue-100 p-2 hover:bg-teal-300"
                    >
                      <Tippy
                        content={content}
                        animation="shift-away"
                        arrow={true}
                      >
                        <Image alt="" height="128" width="128" src={image} />
                      </Tippy>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-10 grid grid-cols-1 content-center sm:grid-cols-3">
        <div className="copyright text-center text-white sm:text-left">
          Copyright &copy; {new Date().getFullYear()}{" "}
          <Link
            href="https://discord.gg/CV5WQuWf9G"
            target="_blank"
            className="text-blue-200"
          >
            Premier Crafty
          </Link>
          . All rights reserved.
        </div>

        <div className="hidden items-center justify-center lg:flex">
          <ul className="flex space-x-6 text-white">
            {SocialMedia.map(({ image, link }, index) => {
              return (
                <Link target="_blank" href={link} key={index}>
                  <Image
                    alt=""
                    width={50}
                    height={50}
                    src={image}
                    className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                  />
                </Link>
              );
            })}
          </ul>
        </div>

        <span className="text-center text-white sm:text-right">
          Created by:{" "}
          <Link target="_blank" href="https://github.com/0zX19" className="">
            <span className="text-blue-200">Andri Hermawan</span>
          </Link>
        </span>
      </div>
    </footer>
  );
}
