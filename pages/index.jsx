import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';
import { BsBoxArrowRight  } from "react-icons/bs";

export default function Index() {
	
  return (
    <>
    <>
    <div className="py-20 mt-19 max-auto">
    <div className="relative flex flex-col items-center max-w-screen-xl px-5 mx-auto md:flex-row sm:px-6 p-8 py-6 sm:py-5 md:grid-rows-1 sm:grid-cols-2 sm:grid-flow-col grid grid-flow-row">
      <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-3 gap-x-8 animation-timing-function animate-fade-right animate-once animate-ease-in-out animate-alternate animate-fill-backwards">
        <h2 className="antialiased text-white text-4xl font-bold lg:text-4xl xl:text-5xl text-black-600 leading-relaxed">
        Premier <span class="text-amber-400">Crafty</span>
        </h2>
        <p className="text-slate-700 hover:text-slate-700 bg-stone-50 dark:bg-stone-50 hover:dark:bg-stone-50 rounded-lg px-3 bg-cover text-md text-center font-semibold text-xl">Craft Your Creativity</p>
        <p className="antialiased text-black-500 mt-4 mb-6 text-lg text-white font-semibold"> Welcome to Premier Crafty, a place that provides <a className="font-semibold text-white">server building services</a>, <a className="font-semibold text-white">discord bots</a>, <a className="font-semibold text-white">design</a>, which of course can make your server look more attractive</p>
        <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
        <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
          <button className="font-semibold mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 rounded-lg text-sm text-center py-3 lg:py-4 px-12 lg:px-13 items-center hover:bg-indigo-500 delay-150 drop-shadow-2xl">
          <i className={`cursor-pointer fa-brands fa-discord fa-sm text-white mr-2`}/>
          Join Our Server
          </button>
        </a>
        <a target="__blank" href="/FAQs">
          <button className="font-semibold mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 rounded-lg text-sm text-center py-3 lg:py-4 px-12 lg:px-13 items-center hover:bg-indigo-500 delay-150 drop-shadow-2xl">
          <i className={`cursor-pointer fa fa-question-circle fa-sm text-white mr-2`}/>
          FAQs
          </button>
        </a>
        </div>
      </div>
      <div className="flex md:flex sm:flex w-full">
        <div className="w-full justify-between">
          <span className="undrag pointer-events-none -top-[10vw] h-[29vw] items-center justify-between shadow-2xl">
            <img width="650" src="/img/banner2.jpg" className="rounded-lg drop-shadow-xl animation-timing-function animate-fade-left animate-once animate-ease-in-out animate-alternate animate-fill-backwards"></img>
          </span>
        </div>
      </div>
    </div>
    </div>
<div className="py-20 h-full"/>
    <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div className="py-20 mt-19 max-auto">
    <div className="relative flex flex-col items-center max-w-screen-xl px-5 mx-auto md:flex-row sm:px-6 p-8 py-6 sm:py-5 md:grid-rows-1 grid-cols-1 sm:grid-cols-1 sm:grid-flow-col grid grid-flow-row">
      <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-3 gap-x-8 animate-fade-right animate-once animate-ease-in-out animate-alternate animate-fill-backwards">
      <div class="ring-2 ring-blue-500 bg-gradient-to-br bg-neutral-800/10 hover:bg-neutral-800/20 p-5 shadow-lg hover:shadow-xl rounded-xl">
                      <div class="md:flex">
                          <div class="p-8">
                          <h1 class="animateHeader text-lg font-semibold text-white/90 mt-2 text-left">Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide. Some of the provisions that we apply include:</h1>
                          <div className="flex justify-center mx-auto mt-6">
                            <span className="inline-block w-40 h-1 bg-blue-500 rounded-full"></span>
                            <span className="inline-block w-3 h-1 mx-1 bg-blue-500 rounded-full"></span>
                            <span className="inline-block w-1 h-1 bg-blue-500 rounded-full"></span>
                        </div>                   
                <p class="mt-5 text-left list-inside text-white font-semibold">
                          1. Shop Open Order from 9.00 AM - 22.00 PM
                          <div className="py-2"></div>
                          2. If the customer opens the ticket above our open order hours, it will be responded or worked on the next day
                          <div className="py-2"></div>
                          3. Especially for discord・bot we do not accept projects that harm other parties such as spamming, scamming, raids etc.
                          <div className="py-2"></div>
                          4. Please Open Ticket if you want to ask for more details or are ready to make an order transaction
                          </p>
                          </div>
                      </div>
                      </div>
      </div>
    </div>
    </div>
    <div className="relative overflow-hidden bg-gray-900 pt-16 pb-32 space-y-24">
    <div className="relative">
        <div className="lg:mx-auto lg:grid lg:max-w-7xl lg:grid-flow-col-dense lg:grid-cols-2 lg:gap-24 lg:px-8 ">
            <div className="mx-auto max-w-xl px-6 lg:mx-0 lg:max-w-none lg:py-16 lg:px-0 ">

                <div>
                    <div>
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                stroke-width="1.5" stroke="currentColor" aria-hidden="true"
                                className="h-8 w-8 text-white">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z">
                                </path>
                            </svg>
                        </span>
                    </div>

                    <div className="mt-6">
                        <h2 className="text-3xl font-bold tracking-tight text-white">
                            Natural Language Processing (NLP):
                        </h2>
                        <p className="mt-4 text-lg text-gray-300">
                            The AI product utilizes advanced NLP algorithms to understand and interpret human language,
                            enabling it to accurately process and analyze text-based inputs.
                        </p>
                        <div className="mt-6">
                            <a className="inline-flex rounded-lg bg-pink-600 px-4 py-1.5 text-base font-semibold leading-7 text-white shadow-sm ring-1 ring-pink-600 hover:bg-pink-700 hover:ring-pink-700"
                                href="/login">
                                Learn More
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-12 sm:mt-16 lg:mt-0">
                <div className="-mr-48 pl-6 md:-mr-16 lg:relative lg:m-0 lg:h-full lg:px-0">
                    <img loading="lazy" width="647" height="486"
                        className="w-full rounded-xl shadow-2xl ring-1 ring-black ring-opacity-5 lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none" src="https://images.unsplash.com/photo-1569144157591-c60f3f82f137"/>
                </div>
            </div>
        </div>
    </div>



    <div className="relative">
        <div className="lg:mx-auto lg:grid lg:max-w-7xl lg:grid-flow-col-dense lg:grid-cols-2 lg:gap-24 lg:px-8 ">
            <div className="mx-auto max-w-xl px-6 lg:mx-0 lg:max-w-none lg:py-16 lg:px-0 lg:col-start-2">
                <div>
                    <div>
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                stroke-width="1.5" stroke="currentColor" aria-hidden="true"
                                className="h-8 w-8 text-white">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z">
                                </path>
                            </svg>
                        </span>
                    </div>
                    <div className="mt-6">
                        <h2 className="text-3xl font-bold tracking-tight text-white">
                            Sentiment Analysis:
                        </h2>
                        <p className="mt-4 text-lg text-gray-300">
                            The product has built-in sentiment analysis capabilities, allowing it to determine the
                            sentiment (positive, negative, or neutral) expressed in text or customer feedback.
                        </p>
                        <div className="mt-6">
                            <a className="inline-flex rounded-lg bg-pink-600 px-4 py-1.5 text-base font-semibold leading-7 text-white shadow-sm ring-1 ring-pink-600 hover:bg-pink-700 hover:ring-pink-700"
                                href="/login">
                                Learn More
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-12 sm:mt-16 lg:mt-0">
                <div className="-ml-48 pr-6 md:-ml-16 lg:relative lg:m-0 lg:h-full lg:px-0">
                    <img alt="Inbox user interface" loading="lazy" width="647" height="486"
                        className="w-full rounded-xl shadow-xl ring-1 ring-black ring-opacity-5 lg:absolute lg:right-0 lg:h-full lg:w-auto lg:max-w-none" src="https://images.unsplash.com/photo-1599134842279-fe807d23316e"/>
                </div>
            </div>
        </div>
    </div>



    <div className="relative">
        <div className="lg:mx-auto lg:grid lg:max-w-7xl lg:grid-flow-col-dense lg:grid-cols-2 lg:gap-24 lg:px-8 ">
            <div className="mx-auto max-w-xl px-6 lg:mx-0 lg:max-w-none lg:py-16 lg:px-0 ">
                <div>
                    <div>
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                                stroke-width="1.5" stroke="currentColor" aria-hidden="true"
                                className="h-8 w-8 text-white">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z">
                                </path>
                            </svg>
                        </span>
                    </div>
                    <div className="mt-6">
                        <h2 className="text-3xl font-bold tracking-tight text-white">
                            Natural Language Generation (NLG):
                        </h2>
                        <p className="mt-4 text-lg text-gray-300">
                            The AI product can generate human-like written content, summaries, or reports based on
                            structured data or analysis results.
                        </p>
                        <div className="mt-6">
                            <a className="inline-flex rounded-lg bg-pink-600 px-4 py-1.5 text-base font-semibold leading-7 text-white shadow-sm ring-1 ring-pink-600 hover:bg-pink-700 hover:ring-pink-700"
                                href="/login">
                                Learn More
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-12 sm:mt-16 lg:mt-0">
                <div className="-mr-48 pl-6 md:-mr-16 lg:relative lg:m-0 lg:h-full lg:px-0">
                    <img loading="lazy" width="646" height="485"
                        className="w-full rounded-xl shadow-2xl ring-1 ring-black ring-opacity-5 lg:absolute lg:left-0 lg:h-full lg:w-auto lg:max-w-none"
                        src="https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e"/>
                </div>
            </div>
        </div>
    </div>
</div>
          <div className="py-20 mt-19 max-auto">
    <div className="relative flex flex-col items-center max-w-screen-xl px-5 mx-auto md:flex-row sm:px-6 p-8 py-6 sm:py-5 md:grid-rows-1 grid-cols-1 sm:grid-cols-1 sm:grid-flow-col grid grid-flow-row">
      <section className="ring-2 ring-blue-500 bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-lg">
          <div className="container flex flex-col justify-center px-4 py-8 mx-auto md:p-8">
            <h2 className="text-2xl font-semibold sm:text-4xl text-white">Frequently Asked <span class="text-indigo-600">Questions</span></h2>
            <p className="mt-4 mb-8 text-gray-400 dark:text-gray-400">FAQs Source Code</p>
            <div className="space-y-4">
              <details className="w-full border rounded-lg">
                <summary className="px-4 py-6 focus:outline-none focus-visible:ri text-white font-semibold">What is Source Code?</summary>
                <p className="px-4 py-6 pt-0 ml-4 -mt-4 text-gray-400 dark:text-gray-400 font-semibold">Source Code is a pure code that has been made in such a way and its logic by the <a className="text-purple-600 hover:underline dark:text-purple-500">Premier Crafty</a> and <a className="text-purple-600 hover:underline dark:text-purple-500">Dev Raiden</a> team.</p>
              </details>
              <details className="w-full border rounded-lg">
                <summary className="px-4 py-6 focus:outline-none focus-visible:ri text-white font-semibold">Can I get a source code?</summary>
                <p className="px-4 py-6 pt-0 ml-4 -mt-4 text-gray-400 dark:text-gray-400 font-semibold">Of course you can, you can request to get a source code if you buy a discord bot product that we sell. And also you must obey the applicable regulations if you want to get a source code.</p>
              </details>
              <details className="w-full border rounded-lg">
                <summary className="px-4 py-6 focus:outline-none focus-visible:ri text-white font-semibold">Are there additional costs if you take the source code?</summary>
                <p className="px-4 py-6 pt-0 ml-4 -mt-4 text-gray-400 dark:text-gray-400 font-semibold">There, you can ask further questions on the ticket that you will make later.</p>
              </details>
            </div>
          </div>
        </section>
    </div>
    </div>
      <div className="py-10"></div>
    </>
      </>
  )
}
