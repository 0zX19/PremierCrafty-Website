import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';

export default function FAQs() {
	
  return (
    <>
      <div className="py-10">
      <div className="md:flex w-full justify-center">
      <img width="500" src="/img/Faqs.webp" />
      </div>
           <div className="py-4 mt-8 max-w-3xl mx-auto">
           <h3 class="text-3xl sm:text-4xl leading-normal font-extrabold tracking-tight text-gray-900">
                Frequently Asked <span class="text-indigo-600">Questions</span>
            </h3>
            </div>
            <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 px-10 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
                <div class="md:flex">
                    <div class="p-8">
                    <h1 class="animateHeader text-white text-xl font-semibold mt-3 list-inside text-sky-300/100 text-opacity-50">FAQs Source Code</h1>
                    <p class="mt-5 text-left list-inside text-gray-400 dark:text-gray-400 font-semibold">
                    <p class="text-white">Q: What is Source Code?</p>
                    A: Surce Code is a pure code that has been made in such a way and its logic by the <a className="text-purple-600 hover:underline dark:text-purple-500">Premier Crafty</a> and <a className="text-purple-600 hover:underline dark:text-purple-500">Dev Raiden</a> team.
                    <div className="py-2"></div>
                    <p class="text-white">Q: Can I get a source code?</p>
                    A: Of course you can, you can request to get a source code if you buy a discord bot product that we sell. And also you must obey the applicable regulations if you want to get a source code. 
                    <div className="py-2"></div>
                    <p class="text-white">Q: Are there additional costs if you take the source code?</p>
                    A: There, you can ask further questions on the ticket that you will make later.
                    </p>
                    </div>
                </div>
                </div>
            </div>
            <div className="py-10"></div>
      </>
  )
}
