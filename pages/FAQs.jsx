import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';

export default function FAQs() {
	
  return (
    <>
      <div>
           <div className="py-4 mt-8 max-w-3xl mx-auto">
            <h1 className="animateHeader text-4xl font-extrabold text-center text-white">
              <i className={"text-amber-400 mr-2 fa-solid fa-scroll"}/> Premier Crafty Frequently Asked Questions
              </h1>
            </div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
                <div class="md:flex">
                    <div class="p-8">
                    <h1 class="animateHeader text-white text-xl font-semibold mt-3 list-inside text-sky-300/100 text-opacity-50">FAQs Source Code</h1>
                    <p class="mt-5 text-left list-inside text-gray-600 dark:text-gray-400 font-semibold">
                    <p class="underline underline-offset-8 text-white">Q: What is Source Code?</p>
                    A: Surce Code is a pure code that has been made in such a way and its logic by the <a className="text-purple-600 hover:underline dark:text-purple-500">Premier Crafty</a> and <a className="text-purple-600 hover:underline dark:text-purple-500">Dev Raiden</a> team.
                    <div className="py-2"></div>
                    <p class="underline underline-offset-8 text-white">Q: Can I get a source code?</p>
                    A: Of course you can, you can request to get a source code if you buy a discord bot product that we sell. And also you must obey the applicable regulations if you want to get a source code. 
                    <div className="py-2"></div>
                    <p class="underline underline-offset-8 text-white">Q: Are there additional costs if you take the source code?</p>
                    A: There, you can ask further questions on the ticket that you will make later.
                    </p>
                    </div>
                </div>
                </div>
            </div>
      </>
  )
}
