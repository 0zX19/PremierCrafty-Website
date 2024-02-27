import Link from "next/link";
import Tippy from "@tippyjs/react";

export default function Footer() {
  return (
    <>
      <footer className="pb-15 lg:pb-15 sm:pb-15 mx-auto w-full py-10 pt-10 sm:pt-10 md:pb-10 md:pt-10 lg:pt-10">
        <div className="mx-auto pt-10 md:mx-auto">
          <div className="mx-auto grid grid-cols-2 gap-x-11 gap-y-11 md:mx-auto md:grid-cols-5 lg:grid-cols-4">
            <div className="col-span-2">
              <div className="flex items-center space-x-5">
                <img src="/img/crafty.png" className="w-12 rounded-full" />
                <p className="text-xl font-bold text-white">
                  Premier{" "}
                  <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
                    Crafty
                  </span>
                </p>
              </div>
            </div>
            <div className="col-span-1">
              <p className="mb-4 mt-3 bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Company
              </p>
              <div>
                <Link href="/ourbot">
                  <a className="text-lg font-medium text-white">Our Bots</a>
                </Link>
              </div>
              <div>
                <Link href="/">
                  <a className="text-lg font-medium text-white">Bot Cathy</a>
                </Link>
              </div>
              <div>
                <Link href="/staff">
                  <a className="text-lg font-medium text-white">
                    Staff & Teams
                  </a>
                </Link>
              </div>
              <div>
                <Link href="/feedback">
                  <a className="text-lg font-medium text-white">Feedback</a>
                </Link>
              </div>
              <div>
                <Link href="/product">
                  <a className="text-lg font-medium text-white">Product</a>
                </Link>
              </div>
              <div>
                <Link href="/gallery">
                  <a className="text-lg font-medium text-white">Gallery</a>
                </Link>
              </div>
            </div>
            <div className="col-span-1">
              <p className="mb-4 mt-3 bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Legal
              </p>
              <div>
                <Link href="/privacy">
                  <a className="text-lg font-medium text-white">
                    Privacy Policy
                  </a>
                </Link>
              </div>
              <div>
                <Link href="/tos">
                  <a className="text-lg font-medium text-white">
                    Terms Of Service
                  </a>
                </Link>
              </div>
            </div>
            <div className="col-span-1">
              <p className="mb-4 mt-3 bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Our Bots
              </p>
              <div>
                <Link href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot">
                  <a className="text-lg font-medium text-white">Cathy</a>
                </Link>
              </div>
              <div>
                <Link href="https://discord.com/api/oauth2/authorize?client_id=797688230869991456&permissions=1101725223184&scope=bot%20applications.commands">
                  <a className="text-lg font-medium text-white">Haruka</a>
                </Link>
              </div>
              <div>
                <Link href="https://discord.com/api/oauth2/authorize?client_id=944291538542940203&permissions=2196884800&scope=bot%20applications.commands">
                  <a className="text-lg font-medium text-white">Haruka Music</a>
                </Link>
              </div>
              <div>
                <Link href="https://discord.com/api/oauth2/authorize?client_id=1048836503054327848&permissions=3524608&scope=bot">
                  <a className="text-lg font-medium text-white">
                    Music Station 🎧
                  </a>
                </Link>
              </div>
              <div>
                <Link href="https://discord.com/api/oauth2/authorize?client_id=1043097465236238377&permissions=36964352&scope=bot">
                  <a className="text-lg font-medium text-white">
                    Music Station 1
                  </a>
                </Link>
              </div>
              <div>
                <Link href="https://discord.com/api/oauth2/authorize?client_id=1043099317801603112&permissions=37079040&scope=bot">
                  <a className="text-lg font-medium text-white">
                    Music Station 2
                  </a>
                </Link>
              </div>
              <div>
                <Link href="https://discord.com/api/oauth2/authorize?client_id=1019882909634666516&permissions=1515015630199&scope=applications.commands%20bot">
                  <a className="text-lg font-medium text-white">Callista</a>
                </Link>
              </div>
              <div>
                <Link href="https://discord.com/api/oauth2/authorize?client_id=833621782115778601&permissions=2184306689&scope=bot">
                  <a className="text-lg font-medium text-white">Amber Na</a>
                </Link>
              </div>
              <div>
                <Link href="https://discord.com/api/oauth2/authorize?client_id=1092311221476266004&permissions=2147483656&scope=bot">
                  <a className="text-lg font-medium text-white">Erina</a>
                </Link>
              </div>
            </div>
            <div className="col-span-1">
              <p className="mb-4 mt-3 bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Help And Support
              </p>
              <div>
                <Link href="/contactus">
                  <a className="text-lg font-medium text-white">Contact Us</a>
                </Link>
              </div>
              <div>
                <Link href="/FAQs">
                  <a className="text-lg font-medium text-white">FAQs</a>
                </Link>
              </div>
            </div>
            <div className="col-span-2">
              <p className="mb-4 mt-3 bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                About Premier Crafty
              </p>
              <div>
                <p className="animateHeader mt-3 text-wrap text-left text-xl font-semibold text-white">
                  Premier Crafty is a Market Server for your discord server and
                  user needs, we also provide other services such as Top Up
                  Diamond Mobile Legend and Premium App, please check the
                  Product Category to see some of the services we provide.
                </p>
              </div>
            </div>
            <div className="col-span-2">
              <p className="mb-4 mt-3 bg-gradient-to-r from-teal-500 via-purple-500 to-orange-500 bg-clip-text text-lg font-bold text-transparent sm:mb-3 sm:mt-0">
                Accepted Payment Method
              </p>
              <div>
                <div className="grid h-full w-full grid-cols-3 items-center justify-center gap-2 sm:grid-cols-6">
                  <div className=" flex aspect-video items-center justify-center rounded-lg bg-blue-100 p-2 hover:bg-blue-100">
                    <Tippy
                      content={`083 114 398 015`}
                      animation="shift-away"
                      arrow={false}
                    >
                      <a>
                        <img width="95" src="/img/logo dana.png" />
                      </a>
                    </Tippy>
                  </div>
                  <div className=" flex aspect-video items-center justify-center rounded-lg bg-blue-100 p-2 hover:bg-blue-100">
                    <Tippy
                      content={`083 114 398 015`}
                      animation="shift-away"
                      arrow={false}
                    >
                      <a>
                        <img width="95" src="/img/logo gopay.png" />
                      </a>
                    </Tippy>
                  </div>
                  <div className=" flex aspect-video items-center justify-center rounded-lg bg-blue-100 p-2 hover:bg-blue-100">
                    <Tippy
                      content={`9000044146521 a/n Putu Merta Perdana`}
                      animation="shift-away"
                      arrow={false}
                    >
                      <a>
                        <img width="95" src="/img/logomandi.png" />
                      </a>
                    </Tippy>
                  </div>
                  <div className=" flex aspect-video items-center justify-center rounded-lg bg-blue-100 p-2 hover:bg-blue-100">
                    <Tippy
                      content={`andrih1997`}
                      animation="shift-away"
                      arrow={false}
                    >
                      <a
                        target="_blank"
                        href="https://www.paypal.com/paypalme/andrih1997"
                      >
                        <img width="95" src="/img/paypal.png" />
                      </a>
                    </Tippy>
                  </div>
                  <div className=" flex aspect-video items-center justify-center rounded-lg bg-blue-100 p-2 hover:bg-blue-100">
                    <Tippy
                      content={`08886934142`}
                      animation="shift-away"
                      arrow={false}
                    >
                      <a>
                        <img width="95" src="/img/logo ovo.png" />
                      </a>
                    </Tippy>
                  </div>
                  <div className="flex aspect-video items-center justify-center rounded-lg bg-blue-100 p-2 hover:bg-blue-100">
                    <Tippy
                      content={`8550418127 a/n Indri Cahyani`}
                      animation="shift-away"
                      arrow={false}
                    >
                      <a>
                        <img width="95" src="/img/bca.png" />
                      </a>
                    </Tippy>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-1 content-center sm:grid-cols-2 md:grid-cols-3">
            <p className="text-center text-white sm:text-left">
              Copyright &copy; {new Date().getFullYear()}{" "}
              <a
                target="__blank"
                href="https://discord.gg/CV5WQuWf9G"
                className="text-indigo-600 dark:text-indigo-600"
              >
                Premier Crafty
              </a>
              . All rights reserved.
            </p>
            <div className="hidden items-center justify-center md:flex">
              <div>
                <ul className="text-gray-600 dark:text-gray-400">
                  <li>
                    <Link
                      target="_blank"
                      href="https://instagram.com/premiercrafty/"
                    >
                      <a className="text-lg font-medium">
                        <img
                          src="/img/instagram.png"
                          className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                        />
                      </a>
                    </Link>
                    <Link target="_blank" href="https://discord.gg/CV5WQuWf9G">
                      <a className="ps-8 text-lg font-medium">
                        <img
                          src="/img/discord.png"
                          className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                        />
                      </a>
                    </Link>
                    <Link
                      target="_blank"
                      href="mailto:premiercrafty95@gmail.com"
                    >
                      <a className="ps-8 text-lg font-medium">
                        <img
                          src="/img/gmail.png"
                          className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                        />
                      </a>
                    </Link>
                    <Link
                      target="_blank"
                      href="https://www.paypal.com/paypalme/andrih1997"
                    >
                      <a className="ps-8 text-lg font-medium">
                        <img
                          src="/img/paypalnew.png"
                          className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                        />
                      </a>
                    </Link>
                    <Link target="_blank" href="https://github.com/0zX19">
                      <a className="ps-8 text-lg font-medium">
                        <img
                          src="/img/github.png"
                          className={`fa-brands fa-instagram fa-lg h-6 w-6 text-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110`}
                        />
                      </a>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <p className="text-center text-white sm:text-right">
              Created by:{" "}
              <a
                target="__blank"
                href="https://github.com/0zX19"
                className="text-indigo-600 dark:text-indigo-600"
              >
                Andri Hermawan
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
