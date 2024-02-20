import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';
import { BsRobot, BsShareFill  } from "react-icons/bs";

export default function BotCathy() {
	
  return (
    <>
      <div className="w-full my-10">
        <div className="md:flex w-full justify-center">
      <img width="600" className="rounded-lg" src="/img/cathy.png" />
      </div>
      <p className="mt-6 animateHeader text-4xl font-extrabold text-center text-white">
        Time to add Cathy to <span class="text-indigo-600">your server</span>.
        </p>
        <p className="animateHeader text-white text-opacity-50 text-center mt-5 text-xl font-semibold">
        Multipurpose discord bot using english language, helpfull for your server events and daily activity
	      </p>
        <div className="animateHeader mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-5" width="16">
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div className="flex items-center max-w-3xl mx-auto">
      <div className="bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 shadow-lg shadow-blue-500 rounded-lg w-full h-auto mt-6" height="300">
                                <div className="relative">
                                    <div className="flex flex-col lg:flex-row justify-between w-full p-6 px-8 items-center h-full">
                                    <div className="flex flex-col lg:justify-start justify-center items-center lg:items-start mt-5 lg:mt-0 w-full">
                                        <div className="flex items-center">
                                        <p className="flex items-center text-white text-4xl font-semibold">
                                        Cathy
                                        </p>
                                        </div>
                                        <div className="py-2 right-5"/>
                                        <div className="text-center gap-5">
                                          <Tippy content={`Add to Discord`} animation="shift-away" arrow={false}>
                                        <button className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-10 max-w-[40px] h-10 max-h-[40px] rounded-lg text-xs text-light-blue-500 hover:bg-light-blue-500/10 active:bg-light-blue-500/30">
                                            <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                                            <Link
                                                href="https://discord.com/api/oauth2/authorize?client_id=909383364555988993&permissions=1618568661073&scope=bot"
                                              >
                                            <BsRobot  className="text-xl font-medium transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white" alt="Instagram" width="150" />
                                              </Link>
                                            </span>
                                        </button>
                                          </Tippy>
                                        <Tippy content={`Support Server`} animation="shift-away" arrow={false}>
                                        <button className="relative middle none font-sans font-medium text-center uppercase transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-10 max-w-[40px] h-10 max-h-[40px] rounded-lg text-xs text-light-blue-500 hover:bg-light-blue-500/10 active:bg-light-blue-500/30">
                                            <span className="absolute top-1/2 left-1/2 transform -translate-y-1/2 -translate-x-1/2">
                                            <Link
                                                href="https://discord.gg/CV5WQuWf9G"
                                              >
                                            <BsShareFill  className="text-xl font-medium transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 duration-300 text-white" alt="Discord" width="150" />
                                              </Link>
                                            </span>
                                        </button>
                                        </Tippy>
                                  </div>
                                        <p className="text-white/50 text-md mt-3">
                                        <a className="text-white font-sans subpixel-antialiased text-center font-semibold">A cool multipurpose discord bot which can server all your needs</a>
                                        </p>
                                    </div>
                                    <div className={`order-first lg:order-last flex-shrink-0 relative w-[160px] h-[160px] rounded-full pulse-avatar-online `}>
                                    <img alt="cathy" src={`/img/cathy.png`} width="160" height="160" className={`bg-neutral-700 w-[160px] h-[160px] rounded-full`} />
                                        <div className={`bg-[#46f154] rounded-full px-[4px] py-[1px] flex items-center absolute bottom-0 right-4`}>
                                        <Tippy content="Online" animation="shift-away" arrow={false}>
                                            <i className={`fad fa-circle text-2xl text-online`} />
                                        </Tippy>
                                        </div>
                                    </div>
                                    </div>
                                </div>
                            </div>
      </div>
        </div>
      </div>
      <div className="py-10"></div>
      <div className="py-10 max-w-3xl mx-auto">
      <h2 className="animateHeader text-4xl font-extrabold text-center text-white hover:border-slate-400">
       Features
      </h2>
      </div>
      <section className="py-12 bg-gray-900 text-gray-100 sm:py-12 lg:py-16">
    <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center xl:max-w-2xl">
            <h2 className="text-3xl font-bold leading-tight text-gray-50 sm:text-4xl xl:text-5xl mb-6">We are just
                getting started!</h2>
            <p className="mb-4">We are creating a tool that helps you be more productive and efficient when building
                websites and webapps</p>

        </div>
        <div
            className="grid max-w-4xl lg:max-w-6xl grid-cols-1 mx-auto mt-8 text-center gap-y-4 sm:gap-x-8 sm:grid-cols-2 lg:grid-cols-3 sm:mt-12 lg:mt-20 sm:text-left">
            <div className="relative">
                <div className="absolute -inset-1">
                    <div
                        className="w-full h-full rotate-180 opacity-30 blur-lg filter bg-gradient-to-r from-yellow-400 via-pink-500 to-green-600">
                    </div>
                </div>
                <div className="relative overflow-hidden bg-white shadow-md rounded-xl h-full">
                    <div className="p-9"><svg className="w-12 h-12 mx-auto text-gray-400 sm:mx-0" viewBox="0 0 24 24"
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11 8L20 8" stroke="#111827" stroke-width="2" stroke-linecap="round"></path>
                            <path d="M4 16L14 16" stroke="#111827" stroke-width="2" stroke-linecap="round"></path>
                            <ellipse cx="7" cy="8" rx="3" ry="3" transform="rotate(90 7 8)" stroke="#111827"
                                stroke-width="2" stroke-linecap="round"></ellipse>
                            <ellipse cx="17" cy="16" rx="3" ry="3" transform="rotate(90 17 16)" stroke="#111827"
                                stroke-width="2" stroke-linecap="round"></ellipse>
                        </svg>
                        <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">Realtime Collaboration</h3>
                        <p className="mt-6 text-base text-gray-600">Collaborate in realtime with other editors in a
                            project. See what othe editors are doing and edit even a simple text together</p>
                    </div>
                </div>
            </div>
            <div className="overflow-hidden bg-white shadow-md rounded-xl">
                <div className="p-9"><svg className="w-12 h-12 mx-auto text-gray-400 sm:mx-0" viewBox="0 0 24 24" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <rect x="13" y="14" width="2" height="2" rx="1" fill="#111827"></rect>
                        <rect x="7" y="11" width="2" height="6" rx="1" fill="#111827"></rect>
                        <rect x="11" y="13" width="2" height="6" rx="1" transform="rotate(90 11 13)" fill="#111827">
                        </rect>
                        <rect x="16" y="12" width="2" height="2" rx="1" fill="#111827"></rect>
                        <path
                            d="M14 8V8C14 7.58326 14 7.37488 13.9655 7.19144C13.8455 6.5546 13.4245 6.01534 12.8358 5.74455C12.6662 5.66654 12.464 5.616 12.0597 5.51493L12 5.5C11.5388 5.3847 11.3082 5.32706 11.1171 5.233C10.5686 4.96315 10.1737 4.45731 10.0449 3.85979C10 3.65151 10 3.41382 10 2.93845V2"
                            stroke="#111827" stroke-width="2" stroke-linecap="round"></path>
                        <path
                            d="M3 14C3 11.4412 3 10.1618 3.61994 9.28042C3.77954 9.05351 3.96572 8.85041 4.17372 8.6763C4.98164 8 6.15442 8 8.5 8H15.5C17.8456 8 19.0184 8 19.8263 8.6763C20.0343 8.85041 20.2205 9.05351 20.3801 9.28042C21 10.1618 21 11.4412 21 14C21 16.5588 21 17.8382 20.3801 18.7196C20.2205 18.9465 20.0343 19.1496 19.8263 19.3237C19.0184 20 17.8456 20 15.5 20H8.5C6.15442 20 4.98164 20 4.17372 19.3237C3.96572 19.1496 3.77954 18.9465 3.61994 18.7196C3 17.8382 3 16.5588 3 14Z"
                            stroke="#111827" stroke-width="2"></path>
                    </svg>
                    <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">History of Edits</h3>
                    <p className="mt-6 text-base text-gray-600">Go back and forth your history of changes and
                        restore your designs to any point in time</p>
                </div>
            </div>
            <div className="relative">
                <div className="absolute -inset-1">
                    <div
                        className="w-full h-full rotate-180 opacity-30 blur-lg filter bg-gradient-to-r from-yellow-400 via-pink-500 to-green-600">
                    </div>
                </div>
                <div className="relative overflow-hidden bg-white shadow-md rounded-xl h-full">
                    <div className="p-9"><svg className="w-12 h-12 mx-auto text-gray-400 sm:mx-0" viewBox="0 0 24 24"
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11 8L20 8" stroke="#111827" stroke-width="2" stroke-linecap="round"></path>
                            <path d="M4 16L14 16" stroke="#111827" stroke-width="2" stroke-linecap="round"></path>
                            <ellipse cx="7" cy="8" rx="3" ry="3" transform="rotate(90 7 8)" stroke="#111827"
                                stroke-width="2" stroke-linecap="round"></ellipse>
                            <ellipse cx="17" cy="16" rx="3" ry="3" transform="rotate(90 17 16)" stroke="#111827"
                                stroke-width="2" stroke-linecap="round"></ellipse>
                        </svg>
                        <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">Integrations</h3>
                        <p className="mt-6 text-base text-gray-600">Step up your designs and workflow with
                            integrations with your favourite tools such as mailchimp, slack, jira etc</p>
                    </div>
                </div>
            </div>
            <div className="overflow-hidden bg-white shadow-md rounded-xl">
                <div className="p-9"><svg className="w-12 h-12 mx-auto text-gray-400 sm:mx-0" viewBox="0 0 24 24" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <rect x="13" y="14" width="2" height="2" rx="1" fill="#111827"></rect>
                        <rect x="7" y="11" width="2" height="6" rx="1" fill="#111827"></rect>
                        <rect x="11" y="13" width="2" height="6" rx="1" transform="rotate(90 11 13)" fill="#111827">
                        </rect>
                        <rect x="16" y="12" width="2" height="2" rx="1" fill="#111827"></rect>
                        <path
                            d="M14 8V8C14 7.58326 14 7.37488 13.9655 7.19144C13.8455 6.5546 13.4245 6.01534 12.8358 5.74455C12.6662 5.66654 12.464 5.616 12.0597 5.51493L12 5.5C11.5388 5.3847 11.3082 5.32706 11.1171 5.233C10.5686 4.96315 10.1737 4.45731 10.0449 3.85979C10 3.65151 10 3.41382 10 2.93845V2"
                            stroke="#111827" stroke-width="2" stroke-linecap="round"></path>
                        <path
                            d="M3 14C3 11.4412 3 10.1618 3.61994 9.28042C3.77954 9.05351 3.96572 8.85041 4.17372 8.6763C4.98164 8 6.15442 8 8.5 8H15.5C17.8456 8 19.0184 8 19.8263 8.6763C20.0343 8.85041 20.2205 9.05351 20.3801 9.28042C21 10.1618 21 11.4412 21 14C21 16.5588 21 17.8382 20.3801 18.7196C20.2205 18.9465 20.0343 19.1496 19.8263 19.3237C19.0184 20 17.8456 20 15.5 20H8.5C6.15442 20 4.98164 20 4.17372 19.3237C3.96572 19.1496 3.77954 18.9465 3.61994 18.7196C3 17.8382 3 16.5588 3 14Z"
                            stroke="#111827" stroke-width="2"></path>
                    </svg>
                    <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">Publish webpage online</h3>
                    <p className="mt-6 text-base text-gray-600">Effortlessly publish your webpages online and make
                        it available to the world with a click of a button</p>
                </div>
            </div>
            <div className="relative">
                <div className="absolute -inset-1">
                    <div
                        className="w-full h-full rotate-180 opacity-30 blur-lg filter bg-gradient-to-r from-yellow-400 via-pink-500 to-green-600">
                    </div>
                </div>
                <div className="relative overflow-hidden bg-white shadow-md rounded-xl h-full">
                    <div className="p-9"><svg className="w-12 h-12 mx-auto text-gray-400 sm:mx-0" viewBox="0 0 24 24"
                            fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M11 8L20 8" stroke="#111827" stroke-width="2" stroke-linecap="round"></path>
                            <path d="M4 16L14 16" stroke="#111827" stroke-width="2" stroke-linecap="round"></path>
                            <ellipse cx="7" cy="8" rx="3" ry="3" transform="rotate(90 7 8)" stroke="#111827"
                                stroke-width="2" stroke-linecap="round"></ellipse>
                            <ellipse cx="17" cy="16" rx="3" ry="3" transform="rotate(90 17 16)" stroke="#111827"
                                stroke-width="2" stroke-linecap="round"></ellipse>
                        </svg>
                        <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">Forms and Data Collection
                        </h3>
                        <p className="mt-6 text-base text-gray-600">Collect data and information from users with
                            forms built on windframe and sort through them in a nice interface</p>
                    </div>
                </div>
            </div>
            <div className="overflow-hidden bg-white shadow-md rounded-xl">
                <div className="p-9"><svg className="w-12 h-12 mx-auto text-gray-400 sm:mx-0" viewBox="0 0 24 24" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <rect x="13" y="14" width="2" height="2" rx="1" fill="#111827"></rect>
                        <rect x="7" y="11" width="2" height="6" rx="1" fill="#111827"></rect>
                        <rect x="11" y="13" width="2" height="6" rx="1" transform="rotate(90 11 13)" fill="#111827">
                        </rect>
                        <rect x="16" y="12" width="2" height="2" rx="1" fill="#111827"></rect>
                        <path
                            d="M14 8V8C14 7.58326 14 7.37488 13.9655 7.19144C13.8455 6.5546 13.4245 6.01534 12.8358 5.74455C12.6662 5.66654 12.464 5.616 12.0597 5.51493L12 5.5C11.5388 5.3847 11.3082 5.32706 11.1171 5.233C10.5686 4.96315 10.1737 4.45731 10.0449 3.85979C10 3.65151 10 3.41382 10 2.93845V2"
                            stroke="#111827" stroke-width="2" stroke-linecap="round"></path>
                        <path
                            d="M3 14C3 11.4412 3 10.1618 3.61994 9.28042C3.77954 9.05351 3.96572 8.85041 4.17372 8.6763C4.98164 8 6.15442 8 8.5 8H15.5C17.8456 8 19.0184 8 19.8263 8.6763C20.0343 8.85041 20.2205 9.05351 20.3801 9.28042C21 10.1618 21 11.4412 21 14C21 16.5588 21 17.8382 20.3801 18.7196C20.2205 18.9465 20.0343 19.1496 19.8263 19.3237C19.0184 20 17.8456 20 15.5 20H8.5C6.15442 20 4.98164 20 4.17372 19.3237C3.96572 19.1496 3.77954 18.9465 3.61994 18.7196C3 17.8382 3 16.5588 3 14Z"
                            stroke="#111827" stroke-width="2"></path>
                    </svg>
                    <h3 className="mt-6 text-2xl font-bold text-gray-900 sm:mt-10">Custom Domains</h3>
                    <p className="mt-6 text-base text-gray-600">Attach your own custom domain to your published
                        projects or website on windframe</p>
                </div>
            </div>
        </div>
    </div>
</section>
      <div className="py-10"></div>
              <div className="mt-19 max-auto py-20">
          <div className="col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-5 gap-x-8">
            <div className="bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 drop-shadow-lg max-w-md mx-auto w-full rounded-xl overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            <img src="/img/help2.png" width="1024" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
            <img src="/img/help2.png" width="540" height="400" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" />  
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white text-center">Cathy</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using english language, helpfull for your server events and daily activity</p>
                    </div>
                </div>
                </div>
            </div>
            <div className="flex md:flex sm:flex xs:flex w-full">
              <div className="w-full justify-center">
              <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" width="400" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                      <div className="md:flex">
                          <div className="md:shrink-0">
                          </div>
                      </div>
                      <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-xl bg-contain" width="600" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
              </div>
            </div>
          </div>
      </div>
      {/* <div className="mt-19 max-auto py-20">
        <div className="col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-5 gap-x-8 ">
          <div className="bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 drop-shadow-lg max-w-md mx-auto w-full rounded-xl overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            <img src="/img/help2.png" width="1024" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
            <img src="/img/help2.png" width="550" height="400" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" />  
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white text-center">Cathy</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using english language, helpfull for your server events and daily activity</p>
                    </div>
                </div>
                </div>
          </div>
          <div className="flex md:flex sm:flex xs:flex w-full">
            <div className="w-full justify-between">
            <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" width="430" height="600" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                    <div className="md:flex">
                        <div className="md:shrink-0">
                        </div>
                    </div>
                    <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-xl bg-contain" width="550" height="600" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
            </div>
          </div>
        </div>
    </div> */}
          {/* <div className="grid grid-cols-1 lg:grid-cols-2 col-start-2 col-span-8 gap-x-8 gap-y-4">
            <div className="bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 drop-shadow-lg max-w-md mx-auto w-full rounded-xl overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
            <img src="/img/help2.png" width="1024" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
            <img src="/img/help2.png" width="550" height="400" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" />  
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                    <div className="p-8">
                    <h2 className="mt-1 leading-tight text-2xl font-semibold text-white text-center">Cathy</h2>
                    <p className="mt-2 text-center text-white-500/150 list-inside text-slate-500">Multipurpose discord bot using english language, helpfull for your server events and daily activity</p>
                    </div>
                </div>
                </div>
            <div className="max-w-md mx-auto w-full rounded-xl overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
                <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" width="330" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                </div>
                <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-xl bg-contain" width="550" height="600" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                </div>
            </div> */}
            <div className="py-10"></div>
      </>
  )
}
