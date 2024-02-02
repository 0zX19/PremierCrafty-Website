import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";

export default function Contact() {
  return (
    <>
      <div className="py-20">
      <div className="w-full my-10">
            <div className="md:flex w-full justify-center">
      <img width="500" src="/img/bck4.png" />
      </div>
                <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
                    Contact Us
                    <p className="text-xl text-white/50 font-normal text-center mb-5">Let us know what you need and we will get back to you in no time.</p>
                </h1>
            </div>
            <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
            <div className=" flex justify-center flex-col items-center">
            <div className="max-w-lg w-full">
                <a target="_blank" rel="norefferer" href="https://instagram.com/premiercrafty/">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center px-4 py-2 items-center transition ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 delay-150 duration-300 drop-shadow-2xl shadow-lg shadow-blue-500/50">
                    <i className={`fa-brands fa-instagram fa-2x text-white`} />
                    @premiercrafty
                    <svg aria-hidden="true" class="animate-bounce ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/294048373969911819">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center px-4 py-2 items-center transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300 drop-shadow-2xl shadow-lg shadow-blue-500/50">
                    <i className={`fa-brands fa-discord fa-2x text-white`} />
                    ! ☠ | mer.#2878
                    <svg aria-hidden="true" class="animate-bounce ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
                <a href="mailto:premiercrafty@gmail.com">
                    <div className="mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm text-center px-4 py-2 items-center transition ease-in-out delay-150 hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 duration-300 drop-shadow-2xl shadow-lg shadow-blue-500/50">
                    <i className={`fa-brands fa-envelope fa-2x text-white`} />
                    premiercrafty@gmail.com
                    <svg aria-hidden="true" class="animate-bounce ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </div>
                </a>
            </div>
        </div>
      </div>
    </>
  )
  }
