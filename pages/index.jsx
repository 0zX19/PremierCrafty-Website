import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';
import { BsBoxArrowRight  } from "react-icons/bs";

export default function Index() {
	
  return (
    <>
    <>
    <div className="relative flex flex-col items-center max-w-screen-xl px-4 mx-auto md:flex-row sm:px-6 p-8">
    <div className="flex items-center py-5 md:w-1/2 md:pb-20 md:pt-10 md:pr-10 animate-fade-right animate-once animate-ease-in-out animate-alternate animate-fill-backwards">
        <div className="text-left text-white">
            <h2
                className="text-4xl font-extrabold leading-10 tracking-tight text-white sm:text-5xl sm:leading-none md:text-6xl">
                Premier <span className="font-bold text-blue-500">Crafty</span>
            </h2>
            <p className="max-w-md mx-auto mt-3 text-base text-white sm:text-lg md:mt-5 md:text-xl md:max-w-3xl font-semibold ">
            Welcome to Premier Crafty, a place that provides <a className="font-semibold text-white">server building services</a>, <a className="font-semibold text-white">discord bots</a>, <a className="font-semibold text-white">design</a>, which of course can make your server look more attractive            </p>
            <div className="mt-5 sm:flex md:mt-8">
                <div className="rounded-md shadow">
                <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
                  <button className="font-semibold mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 rounded-lg text-sm text-center py-3 lg:py-4 px-12 lg:px-13 items-center hover:bg-indigo-500 delay-150 drop-shadow-2xl">
                  <i className={`cursor-pointer fa-brands fa-discord fa-sm text-white mr-2`}/>
                  Join Our Server
                  </button>
                </a>
                </div>
                <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                <a target="__blank" href="/FAQs">
                  <button className="font-semibold mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 rounded-lg text-sm text-center py-3 lg:py-4 px-12 lg:px-13 items-center hover:bg-indigo-500 delay-150 drop-shadow-2xl">
                  <i className={`cursor-pointer fa fa-question-circle fa-sm text-white mr-2`}/>
                  FAQs
                  </button>
                </a>
                </div>
            </div>
        </div>
    </div>
    <div className="flex md:flex sm:flex w-full">
        <div className="w-full justify-between">
          <span className="undrag pointer-events-none -top-[10vw] h-[29vw] items-center justify-between shadow-2xl">
            <img width="650" src="/img/banner2.jpg" className="rounded-lg drop-shadow-xl animate-fade-left animate-once animate-ease-in-out animate-alternate animate-fill-backwards"></img>
          </span>
        </div>
      </div>
    {/* <div className="flex items-center py-5 md:w-1/2 md:pb-20 md:pt-10 md:pl-10">
        <div className="relative w-full p-3 rounded  md:p-8">
            <div className="rounded-lg bg-white text-black w-full">
            <img src="/img/banner2.jpg" className="rounded-lg"/>
            </div>
        </div>
    </div> */}
</div>
{/* <div className="mt-19 max-auto py-20">
    <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-6 sm:py-5">
      <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-3 gap-x-8 animate-fade-right animate-once animate-ease-in-out animate-alternate animate-fill-backwards">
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
            <img width="650" src="/img/banner2.jpg" className="rounded-lg drop-shadow-xl animate-fade-left animate-once animate-ease-in-out animate-alternate animate-fill-backwards"></img>
          </span>
        </div>
      </div>
    </div>
</div> */}
<div className="py-20 h-full"/>
    <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div className="mt-19 max-auto py-20">
          <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
            <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-5 gap-x-8 animate-fade-right animate-once animate-ease-in">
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
            <div className="flex md:flex sm:flex xs:flex w-full animate-fade-left animate-once animate-ease-in">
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
          <div className="py-20 mt-20">

        {/* Discord Bot */}
        <div className="mt-18 max-auto py-10">
            <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
            <div className="flex md:flex sm:flex w-full">
              <div className="w-full md:full">
                <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                  <img width="600" src="/img/discordbot.png"></img>
                </span>
              </div>
            </div>
              <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-9">
                <h1 className="antialiased text-4xl font-semibold lg:text-4xl xl:text-5xl text-black-600 leading-relaxed text-slate-700 hover:text-slate-700 bg-stone-50 dark:bg-stone-50 hover:dark:bg-stone-50 rounded-lg px-3">
                Discord bot
                </h1>
                <p className="antialiased text-black-500 mt-4 mb-6 text-lg text-white font-semibold"> We serve custom discord bot with features choosen by customers.</p>
              </div>
            </div>
        </div>
      {/* Akhir Discord Bot */}
      <div className="py-10"/>
              {/* Source code */}
              <div className="mt-18 max-auto py-10">
            <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
              <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-9">
                <h1 className="antialiased text-slate-700 hover:text-slate-700 bg-stone-50 dark:bg-stone-50 hover:dark:bg-stone-50 rounded-lg px-3 text-4xl font-semibold lg:text-4xl xl:text-5xl text-black-600 leading-relaxed">
                Source code
                </h1>
                <p className="antialiased text-black-500 mt-4 mb-6 text-lg text-white font-semibold"> We also serve discord bot source code with features choosen by customers. Completely made by us with our licence.</p>
              </div>
              <div className="flex md:flex sm:flex w-full">
              <div className="w-full md:full">
                <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                  <img width="600" height="512" src="/img/dev.png"></img>
                </span>
              </div>
            </div>
            </div>
        </div>
      {/* Akhir Source code */}
      <div className="py-10"/>
                    {/* Template code */}
                    <div className="mt-18 max-auto py-10">
            <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
            <div className="flex md:flex sm:flex w-full">
              <div className="w-full md:full">
                <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                  <img width="600" height="512" src="/img/templatecode.png"></img>
                </span>
              </div>
            </div>
              <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-9">
                <h1 className="antialiased text-slate-700 hover:text-slate-700 bg-stone-50 dark:bg-stone-50 hover:dark:bg-stone-50 rounded-lg px-3 text-4xl font-semibold lg:text-4xl xl:text-5xl text-black-600 leading-relaxed">
                Template code
                </h1>
                <p className="antialiased text-black-500 mt-4 mb-6 text-lg text-white font-semibold"> Template code mean ready to use to your discord bot, you can check from our official and particular bots.</p>
              </div>
            </div>
        </div>
      {/* Akhir Template code */}
      <div className="py-10"/>
          {/* Server Builder */}
          <div className="mt-18 max-auto py-10">
            <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
              <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-9">
                <h1 className="antialiased text-slate-700 hover:text-slate-700 bg-stone-50 dark:bg-stone-50 hover:dark:bg-stone-50 rounded-lg px-3 text-4xl font-semibold lg:text-4xl xl:text-5xl text-black-600 leading-relaxed">
                Server Builder
                </h1>
                <p className="antialiased text-black-500 mt-4 mb-6 text-lg text-white font-semibold"> You want to build a discord server but dont know how to setup? We can help you with experienced staff.</p>
              </div>
              <div className="flex md:flex sm:flex w-full">
              <div className="w-full md:full">
                <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                  <img width="600" height="512" src="/img/discordbot.png"></img>
                </span>
              </div>
            </div>
            </div>
        </div>
      {/* Akhir Server Builder */}
      <div className="py-10"/>
                {/* Apps Premium */}
                <div className="mt-18 max-auto py-10">
            <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
            <div className="flex md:flex sm:flex w-full">
              <div className="w-full md:full">
                <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                  <img width="600" height="512" src="/img/premiumapp.png"></img>
                </span>
              </div>
            </div>
              <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-9">
                <h1 className="antialiased text-slate-700 hover:text-slate-700 bg-stone-50 dark:bg-stone-50 hover:dark:bg-stone-50 rounded-lg px-3 text-4xl font-semibold lg:text-4xl xl:text-5xl text-black-600 leading-relaxed">
                Apps Premium
                </h1>
                <p className="antialiased text-black-500 mt-4 mb-6 text-lg text-white font-semibold">You're watching a video or listening to a song through the media application but bothered by the number of ads? we can provide a variety of premium applications to free you from the many ads.</p>
              </div>
            </div>
        </div>
      {/* Akhir Apps Premium */}
      <div className="py-10"/>
                      {/* Graphic Design */}
                      <div className="mt-18 max-auto py-10">
            <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
              <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-9">
                <h1 className="antialiased text-slate-700 hover:text-slate-700 bg-stone-50 dark:bg-stone-50 hover:dark:bg-stone-50 rounded-lg px-3 text-4xl font-semibold lg:text-4xl xl:text-5xl text-black-600 leading-relaxed">
                Graphic Design
                </h1>
                <p className="antialiased text-black-500 mt-4 mb-6 text-lg text-white font-semibold">If you need some graphic design for your discord server or any productions, we serve any design you need.</p>
              </div>
              <div className="flex md:flex sm:flex w-full">
              <div className="w-full md:full">
                <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-items-end">
                  <img width="600" height="512" src="/img/graphicdesign.png"></img>
                </span>
              </div>
            </div>
            </div>
        </div>
      {/* Akhir Graphic Design */}
          </div>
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
      <div className="py-10"></div>
    </>
      </>
  )
}
