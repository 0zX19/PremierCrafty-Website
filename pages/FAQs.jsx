import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';

export default function FAQs() {
	
  return (
    <>
      <div>
           <div className="py-4 mt-8 max-w-3xl mx-auto">
            <h1 className="animateHeader text-4xl font-extrabold text-center text-white">
              <i className={"text-amber-400 mr-2 fa-solid fa-scroll"}/> About
              </h1>
            </div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
                <div class="md:flex">
                    <div class="p-8">
                    <h1 class="animateHeader text-white text-xl font-semibold mt-3 list-inside text-sky-300/100 text-opacity-50">Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide. Some of the provisions that we apply include:</h1>
                    <p class="mt-5 text-left list-inside text-white font-semibold">
                    1. Shop Open Order from 09.00 - 22.00 WIB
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
      </>
  )
}
