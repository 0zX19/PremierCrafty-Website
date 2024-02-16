import Link from "next/link";
import Image from "next/image";
import Tippy from '@tippyjs/react';
import { BsBoxArrowRight  } from "react-icons/bs";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Index() {
	const [clicked, setClicked] = useState(false);
const router = useRouter();
  return (
    <>
    <>
<div className="mt-19 max-auto py-20">
    <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
      <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-5 gap-x-8 ">
        <h2 className="antialiased text-white text-4xl font-bold lg:text-4xl xl:text-5xl text-black-600 leading-relaxed">
        Premier <span class="text-indigo-600">Crafty</span>
        </h2>
        <p className="text-slate-700 hover:text-slate-700 bg-stone-50 dark:bg-stone-50 hover:dark:bg-stone-50 rounded-lg px-3 bg-cover text-md text-center font-semibold text-xl">Craft Your Creativity</p>
        <p className="antialiased text-black-500 mt-4 mb-6 text-lg text-white font-semibold"> Welcome to Premier Crafty, a place that provides <a className="font-semibold text-white">server building services</a>, <a className="font-semibold text-white">discord bots</a>, <a className="font-semibold text-white">design</a>, which of course can make your server look more attractive</p>
        <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
        <a target="__blank" href="https://discord.gg/GYNcxGSQ4B">
           <button
                className="ring-2 ring-blue-500 ring-offset-4 ring-offset-slate-50 dark:ring-offset-slate-900 font-semibold mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 rounded-lg text-sm text-center py-3 lg:py-4 px-12 lg:px-13 items-center hover:bg-indigo-500 delay-150 drop-shadow-2xl"
                onClick={() => {
                    setClicked(true);
                    router.back();
                }}
            >
                {clicked ? <i className="fad fa-spinner-third fa-spin text-white" /> : <><i className='cursor-pointer fa-brands fa-discord fa-sm text-white mr-2' />Join Our Server</>}
            </button>
        </a>
        <a target="__blank" href="/FAQs">
        <button
                className="ring-2 ring-blue-500 ring-offset-4 ring-offset-slate-50 dark:ring-offset-slate-900 font-semibold mt-2 flex justify-between text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 rounded-lg text-sm text-center py-3 lg:py-4 px-12 lg:px-13 items-center hover:bg-indigo-500 delay-150 drop-shadow-2xl"
                onClick={() => {
                    setClicked(true);
                    router.back();
                }}
            >
                {clicked ? <i className="fad fa-spinner-third fa-spin text-white" /> : <><i className='cursor-pointer fa fa-question-circle fa-sm text-white mr-2' />FAQs</>}
            </button>
        </a>
        </div>
      </div>
      <div className="flex md:flex sm:flex w-full">
        <div className="w-full h-full justify-between">
          <span className="undrag pointer-events-none -top-[10vw] h-[34vw] items-center justify-between shadow-2xl">
            <img width="650" src="/img/banner2.jpg" className="rounded-lg drop-shadow-xl"></img>
          </span>
        </div>
      </div>
    </div>
</div>
<div className="py-20 h-full"/>
    {/* <div className="w-full my-11">
    <div class="w-full justify-center md:flex">
    <img width="500" className="rounded-lg" src="/img/crafty.png" />
      </div>
      <p className="mt-6 animateHeader text-4xl font-extrabold text-center text-white">Premier Crafty</p>
            <p className="text-slate-600 text-md text-center font-medium text-xl">Craft Your Creativity</p>
            <h1 className="animateHeader text-white text-center mt-5 text-xl">
            Welcome to Premier Crafty, a place that provides server building services, discord bots, design, which of course can make your server look more attractive
            </h1>
    </div> */}
    <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div className="mt-19 max-auto py-20">
    <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
      <div className="flex flex-col justify-center items-start row-start-2 sm:row-start-1 mr-5 gap-x-8 ">
      <div class="ring-2 ring-blue-500 ring-offset-4 ring-offset-slate-50 dark:ring-offset-slate-900 bg-gradient-to-br bg-neutral-800/10 hover:bg-neutral-800/20 p-5 shadow-lg hover:shadow-xl rounded-xl">
                <div class="md:flex">
                    <div class="p-8">
                    <h1 class="animateHeader text-lg font-semibold text-white/90 mt-2 text-left">Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide. Some of the provisions that we apply include:</h1>
                    <div className="select-none flex pb-6 justify-center mt-6 space-x-4 items-center text-gray-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="124"
                        height="14"
                        fill="currentColor"
                        className=" fill-gray-300  rotate-180"
                      >
                        <path d="M0.466181 9.35938C1.28178 11.6167 3.44138 14 6.28256 14L6.40126 13.9497C7.46574 13.917 8.6719 13.5571 9.63683 12.8442C10.3414 12.3223 10.9196 11.6108 11.2144 10.6987C11.3982 10.0728 11.4556 9.4126 11.3791 8.76221C11.3025 8.11182 11.0919 7.48584 10.7664 6.92579C10.3184 6.20362 9.69044 5.62452 8.9476 5.25293C8.20475 4.88135 7.37767 4.73145 6.55825 4.81934C6.47401 4.82325 6.38977 4.84473 6.31319 4.88331C6.23661 4.92188 6.16768 4.97657 6.11025 5.04346C6.05664 5.11036 6.01069 5.18848 5.98389 5.27295C5.96091 5.35791 5.94943 5.44727 5.95708 5.53614C5.95708 5.62696 5.9724 5.71729 6.01069 5.80079C6.04515 5.88379 6.09876 5.95801 6.16385 6.01758C6.22895 6.07764 6.30553 6.12159 6.38977 6.14698C6.47401 6.17237 6.56208 6.17872 6.65015 6.16504C7.15941 6.08985 7.684 6.15137 8.16646 6.34375C8.64893 6.53614 9.07778 6.85303 9.41474 7.26465C9.7517 7.67676 9.98145 8.1709 10.0848 8.70069C10.1882 9.23047 10.1614 9.7793 10.0121 10.2964C9.49133 11.9565 7.56913 12.6104 6.40126 12.648C4.22634 12.7236 2.35392 10.8057 1.65703 8.875C1.45791 8.34717 1.33538 7.79346 1.28943 7.23243C1.25497 6.78614 1.27029 6.33497 1.33538 5.88868C1.48472 4.88086 1.88294 3.93262 2.49942 3.14014C3.64815 1.75049 5.49376 1.12159 7.68783 1.3667C10.2495 1.65625 12.0147 3.49854 12.8609 4.37891C13.0141 4.54737 13.1787 4.73926 13.351 4.94581L13.7263 5.41016C15.2503 7.30323 17.5401 10.1704 21.6065 8.32178C22.1771 8.01563 22.6557 7.55323 22.9927 6.98389C23.2645 6.53174 23.4368 6.0254 23.4981 5.5H123.51C123.659 5.5 123.789 5.4336 123.877 5.32862C123.954 5.24073 124 5.12598 124 5C124 4.72364 123.782 4.5 123.51 4.5H23.4598C23.3488 3.93848 23.1075 3.41211 22.7476 2.97266C22.2613 2.38233 21.5951 1.98584 20.8599 1.85108C20.4923 1.81055 20.1209 1.83838 19.7647 1.93067C19.5159 1.99561 19.2746 2.09229 19.0449 2.21973C18.4858 2.52881 18.0302 3.00489 17.7315 3.58643C17.6817 3.66358 17.6434 3.75147 17.6243 3.84424L17.6166 3.93897C17.6128 4.00147 17.6166 4.06397 17.6281 4.125C17.6511 4.21729 17.6894 4.30372 17.743 4.37891C17.8004 4.45459 17.8694 4.51661 17.9459 4.56153L18.057 4.60987C18.1068 4.62598 18.1565 4.63624 18.2063 4.64014C18.2638 4.64454 18.325 4.64014 18.3825 4.62647L18.4705 4.60059C18.5548 4.56788 18.6352 4.51661 18.6964 4.4502C18.7386 4.40723 18.773 4.35791 18.8037 4.30469L18.8458 4.21534C19.0181 3.86573 19.2861 3.57813 19.6154 3.3877C19.9485 3.19727 20.3238 3.11377 20.699 3.14649C21.1317 3.2417 21.5185 3.4878 21.8018 3.84375C22.0852 4.2002 22.2422 4.646 22.2498 5.1084C22.2307 5.51172 22.1158 5.9043 21.9167 6.24903C21.7176 6.59424 21.4342 6.88086 21.1011 7.08301C17.9 8.57325 16.2037 6.45411 14.7065 4.56788L14.6261 4.46241C14.3121 4.08252 14.0364 3.73633 13.7646 3.44825C12.8839 2.53663 10.8353 0.398442 7.82568 0.0590868C5.20658 -0.230464 2.96657 0.549321 1.53449 2.28516C0.979278 2.99317 0.565737 3.8042 0.30536 4.67237C0.209633 4.99805 0.133051 5.33155 0.0832729 5.67041C-0.104352 6.91358 0.0258367 8.18702 0.466181 9.35938Z"></path>
                      </svg>
                      <p>✦</p>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="124"
                        height="14"
                        fill="currentColor"
                        className=" fill-gray-300  -rotate-0 -scale-y-100 "
                      >
                        <path d="M0.466181 9.35938C1.28178 11.6167 3.44138 14 6.28256 14L6.40126 13.9497C7.46574 13.917 8.6719 13.5571 9.63683 12.8442C10.3414 12.3223 10.9196 11.6108 11.2144 10.6987C11.3982 10.0728 11.4556 9.4126 11.3791 8.76221C11.3025 8.11182 11.0919 7.48584 10.7664 6.92579C10.3184 6.20362 9.69044 5.62452 8.9476 5.25293C8.20475 4.88135 7.37767 4.73145 6.55825 4.81934C6.47401 4.82325 6.38977 4.84473 6.31319 4.88331C6.23661 4.92188 6.16768 4.97657 6.11025 5.04346C6.05664 5.11036 6.01069 5.18848 5.98389 5.27295C5.96091 5.35791 5.94943 5.44727 5.95708 5.53614C5.95708 5.62696 5.9724 5.71729 6.01069 5.80079C6.04515 5.88379 6.09876 5.95801 6.16385 6.01758C6.22895 6.07764 6.30553 6.12159 6.38977 6.14698C6.47401 6.17237 6.56208 6.17872 6.65015 6.16504C7.15941 6.08985 7.684 6.15137 8.16646 6.34375C8.64893 6.53614 9.07778 6.85303 9.41474 7.26465C9.7517 7.67676 9.98145 8.1709 10.0848 8.70069C10.1882 9.23047 10.1614 9.7793 10.0121 10.2964C9.49133 11.9565 7.56913 12.6104 6.40126 12.648C4.22634 12.7236 2.35392 10.8057 1.65703 8.875C1.45791 8.34717 1.33538 7.79346 1.28943 7.23243C1.25497 6.78614 1.27029 6.33497 1.33538 5.88868C1.48472 4.88086 1.88294 3.93262 2.49942 3.14014C3.64815 1.75049 5.49376 1.12159 7.68783 1.3667C10.2495 1.65625 12.0147 3.49854 12.8609 4.37891C13.0141 4.54737 13.1787 4.73926 13.351 4.94581L13.7263 5.41016C15.2503 7.30323 17.5401 10.1704 21.6065 8.32178C22.1771 8.01563 22.6557 7.55323 22.9927 6.98389C23.2645 6.53174 23.4368 6.0254 23.4981 5.5H123.51C123.659 5.5 123.789 5.4336 123.877 5.32862C123.954 5.24073 124 5.12598 124 5C124 4.72364 123.782 4.5 123.51 4.5H23.4598C23.3488 3.93848 23.1075 3.41211 22.7476 2.97266C22.2613 2.38233 21.5951 1.98584 20.8599 1.85108C20.4923 1.81055 20.1209 1.83838 19.7647 1.93067C19.5159 1.99561 19.2746 2.09229 19.0449 2.21973C18.4858 2.52881 18.0302 3.00489 17.7315 3.58643C17.6817 3.66358 17.6434 3.75147 17.6243 3.84424L17.6166 3.93897C17.6128 4.00147 17.6166 4.06397 17.6281 4.125C17.6511 4.21729 17.6894 4.30372 17.743 4.37891C17.8004 4.45459 17.8694 4.51661 17.9459 4.56153L18.057 4.60987C18.1068 4.62598 18.1565 4.63624 18.2063 4.64014C18.2638 4.64454 18.325 4.64014 18.3825 4.62647L18.4705 4.60059C18.5548 4.56788 18.6352 4.51661 18.6964 4.4502C18.7386 4.40723 18.773 4.35791 18.8037 4.30469L18.8458 4.21534C19.0181 3.86573 19.2861 3.57813 19.6154 3.3877C19.9485 3.19727 20.3238 3.11377 20.699 3.14649C21.1317 3.2417 21.5185 3.4878 21.8018 3.84375C22.0852 4.2002 22.2422 4.646 22.2498 5.1084C22.2307 5.51172 22.1158 5.9043 21.9167 6.24903C21.7176 6.59424 21.4342 6.88086 21.1011 7.08301C17.9 8.57325 16.2037 6.45411 14.7065 4.56788L14.6261 4.46241C14.3121 4.08252 14.0364 3.73633 13.7646 3.44825C12.8839 2.53663 10.8353 0.398442 7.82568 0.0590868C5.20658 -0.230464 2.96657 0.549321 1.53449 2.28516C0.979278 2.99317 0.565737 3.8042 0.30536 4.67237C0.209633 4.99805 0.133051 5.33155 0.0832729 5.67041C-0.104352 6.91358 0.0258367 8.18702 0.466181 9.35938Z"></path>
                      </svg>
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
</div>
    {/* <div className="grid grid-flow-row sm:grid-flow-col grid-rows-2 md:grid-rows-1 sm:grid-cols-2 gap-x-8 py-9 sm:py-5">
          <div>
            <div class="ring-2 ring-blue-500 ring-offset-4 ring-offset-slate-50 dark:ring-offset-slate-900 bg-gradient-to-br bg-neutral-800/10 hover:bg-neutral-800/20 p-5 shadow-lg hover:shadow-xl rounded-xl">
                <div class="md:flex">
                    <div class="p-8">
                    <h1 class="animateHeader text-lg font-normal text-white/90 mt-2 text-center">Premier Crafty is a Market Server for your discord server and user needs, we also provide other services such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of the services we provide. Some of the provisions that we apply include:</h1>
                    <div className="select-none flex pb-6 justify-center mt-6 space-x-4 items-center text-gray-400">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="124"
                        height="14"
                        fill="currentColor"
                        className=" fill-gray-300  rotate-180"
                      >
                        <path d="M0.466181 9.35938C1.28178 11.6167 3.44138 14 6.28256 14L6.40126 13.9497C7.46574 13.917 8.6719 13.5571 9.63683 12.8442C10.3414 12.3223 10.9196 11.6108 11.2144 10.6987C11.3982 10.0728 11.4556 9.4126 11.3791 8.76221C11.3025 8.11182 11.0919 7.48584 10.7664 6.92579C10.3184 6.20362 9.69044 5.62452 8.9476 5.25293C8.20475 4.88135 7.37767 4.73145 6.55825 4.81934C6.47401 4.82325 6.38977 4.84473 6.31319 4.88331C6.23661 4.92188 6.16768 4.97657 6.11025 5.04346C6.05664 5.11036 6.01069 5.18848 5.98389 5.27295C5.96091 5.35791 5.94943 5.44727 5.95708 5.53614C5.95708 5.62696 5.9724 5.71729 6.01069 5.80079C6.04515 5.88379 6.09876 5.95801 6.16385 6.01758C6.22895 6.07764 6.30553 6.12159 6.38977 6.14698C6.47401 6.17237 6.56208 6.17872 6.65015 6.16504C7.15941 6.08985 7.684 6.15137 8.16646 6.34375C8.64893 6.53614 9.07778 6.85303 9.41474 7.26465C9.7517 7.67676 9.98145 8.1709 10.0848 8.70069C10.1882 9.23047 10.1614 9.7793 10.0121 10.2964C9.49133 11.9565 7.56913 12.6104 6.40126 12.648C4.22634 12.7236 2.35392 10.8057 1.65703 8.875C1.45791 8.34717 1.33538 7.79346 1.28943 7.23243C1.25497 6.78614 1.27029 6.33497 1.33538 5.88868C1.48472 4.88086 1.88294 3.93262 2.49942 3.14014C3.64815 1.75049 5.49376 1.12159 7.68783 1.3667C10.2495 1.65625 12.0147 3.49854 12.8609 4.37891C13.0141 4.54737 13.1787 4.73926 13.351 4.94581L13.7263 5.41016C15.2503 7.30323 17.5401 10.1704 21.6065 8.32178C22.1771 8.01563 22.6557 7.55323 22.9927 6.98389C23.2645 6.53174 23.4368 6.0254 23.4981 5.5H123.51C123.659 5.5 123.789 5.4336 123.877 5.32862C123.954 5.24073 124 5.12598 124 5C124 4.72364 123.782 4.5 123.51 4.5H23.4598C23.3488 3.93848 23.1075 3.41211 22.7476 2.97266C22.2613 2.38233 21.5951 1.98584 20.8599 1.85108C20.4923 1.81055 20.1209 1.83838 19.7647 1.93067C19.5159 1.99561 19.2746 2.09229 19.0449 2.21973C18.4858 2.52881 18.0302 3.00489 17.7315 3.58643C17.6817 3.66358 17.6434 3.75147 17.6243 3.84424L17.6166 3.93897C17.6128 4.00147 17.6166 4.06397 17.6281 4.125C17.6511 4.21729 17.6894 4.30372 17.743 4.37891C17.8004 4.45459 17.8694 4.51661 17.9459 4.56153L18.057 4.60987C18.1068 4.62598 18.1565 4.63624 18.2063 4.64014C18.2638 4.64454 18.325 4.64014 18.3825 4.62647L18.4705 4.60059C18.5548 4.56788 18.6352 4.51661 18.6964 4.4502C18.7386 4.40723 18.773 4.35791 18.8037 4.30469L18.8458 4.21534C19.0181 3.86573 19.2861 3.57813 19.6154 3.3877C19.9485 3.19727 20.3238 3.11377 20.699 3.14649C21.1317 3.2417 21.5185 3.4878 21.8018 3.84375C22.0852 4.2002 22.2422 4.646 22.2498 5.1084C22.2307 5.51172 22.1158 5.9043 21.9167 6.24903C21.7176 6.59424 21.4342 6.88086 21.1011 7.08301C17.9 8.57325 16.2037 6.45411 14.7065 4.56788L14.6261 4.46241C14.3121 4.08252 14.0364 3.73633 13.7646 3.44825C12.8839 2.53663 10.8353 0.398442 7.82568 0.0590868C5.20658 -0.230464 2.96657 0.549321 1.53449 2.28516C0.979278 2.99317 0.565737 3.8042 0.30536 4.67237C0.209633 4.99805 0.133051 5.33155 0.0832729 5.67041C-0.104352 6.91358 0.0258367 8.18702 0.466181 9.35938Z"></path>
                      </svg>
                      <p>✦</p>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="124"
                        height="14"
                        fill="currentColor"
                        className=" fill-gray-300  -rotate-0 -scale-y-100 "
                      >
                        <path d="M0.466181 9.35938C1.28178 11.6167 3.44138 14 6.28256 14L6.40126 13.9497C7.46574 13.917 8.6719 13.5571 9.63683 12.8442C10.3414 12.3223 10.9196 11.6108 11.2144 10.6987C11.3982 10.0728 11.4556 9.4126 11.3791 8.76221C11.3025 8.11182 11.0919 7.48584 10.7664 6.92579C10.3184 6.20362 9.69044 5.62452 8.9476 5.25293C8.20475 4.88135 7.37767 4.73145 6.55825 4.81934C6.47401 4.82325 6.38977 4.84473 6.31319 4.88331C6.23661 4.92188 6.16768 4.97657 6.11025 5.04346C6.05664 5.11036 6.01069 5.18848 5.98389 5.27295C5.96091 5.35791 5.94943 5.44727 5.95708 5.53614C5.95708 5.62696 5.9724 5.71729 6.01069 5.80079C6.04515 5.88379 6.09876 5.95801 6.16385 6.01758C6.22895 6.07764 6.30553 6.12159 6.38977 6.14698C6.47401 6.17237 6.56208 6.17872 6.65015 6.16504C7.15941 6.08985 7.684 6.15137 8.16646 6.34375C8.64893 6.53614 9.07778 6.85303 9.41474 7.26465C9.7517 7.67676 9.98145 8.1709 10.0848 8.70069C10.1882 9.23047 10.1614 9.7793 10.0121 10.2964C9.49133 11.9565 7.56913 12.6104 6.40126 12.648C4.22634 12.7236 2.35392 10.8057 1.65703 8.875C1.45791 8.34717 1.33538 7.79346 1.28943 7.23243C1.25497 6.78614 1.27029 6.33497 1.33538 5.88868C1.48472 4.88086 1.88294 3.93262 2.49942 3.14014C3.64815 1.75049 5.49376 1.12159 7.68783 1.3667C10.2495 1.65625 12.0147 3.49854 12.8609 4.37891C13.0141 4.54737 13.1787 4.73926 13.351 4.94581L13.7263 5.41016C15.2503 7.30323 17.5401 10.1704 21.6065 8.32178C22.1771 8.01563 22.6557 7.55323 22.9927 6.98389C23.2645 6.53174 23.4368 6.0254 23.4981 5.5H123.51C123.659 5.5 123.789 5.4336 123.877 5.32862C123.954 5.24073 124 5.12598 124 5C124 4.72364 123.782 4.5 123.51 4.5H23.4598C23.3488 3.93848 23.1075 3.41211 22.7476 2.97266C22.2613 2.38233 21.5951 1.98584 20.8599 1.85108C20.4923 1.81055 20.1209 1.83838 19.7647 1.93067C19.5159 1.99561 19.2746 2.09229 19.0449 2.21973C18.4858 2.52881 18.0302 3.00489 17.7315 3.58643C17.6817 3.66358 17.6434 3.75147 17.6243 3.84424L17.6166 3.93897C17.6128 4.00147 17.6166 4.06397 17.6281 4.125C17.6511 4.21729 17.6894 4.30372 17.743 4.37891C17.8004 4.45459 17.8694 4.51661 17.9459 4.56153L18.057 4.60987C18.1068 4.62598 18.1565 4.63624 18.2063 4.64014C18.2638 4.64454 18.325 4.64014 18.3825 4.62647L18.4705 4.60059C18.5548 4.56788 18.6352 4.51661 18.6964 4.4502C18.7386 4.40723 18.773 4.35791 18.8037 4.30469L18.8458 4.21534C19.0181 3.86573 19.2861 3.57813 19.6154 3.3877C19.9485 3.19727 20.3238 3.11377 20.699 3.14649C21.1317 3.2417 21.5185 3.4878 21.8018 3.84375C22.0852 4.2002 22.2422 4.646 22.2498 5.1084C22.2307 5.51172 22.1158 5.9043 21.9167 6.24903C21.7176 6.59424 21.4342 6.88086 21.1011 7.08301C17.9 8.57325 16.2037 6.45411 14.7065 4.56788L14.6261 4.46241C14.3121 4.08252 14.0364 3.73633 13.7646 3.44825C12.8839 2.53663 10.8353 0.398442 7.82568 0.0590868C5.20658 -0.230464 2.96657 0.549321 1.53449 2.28516C0.979278 2.99317 0.565737 3.8042 0.30536 4.67237C0.209633 4.99805 0.133051 5.33155 0.0832729 5.67041C-0.104352 6.91358 0.0258367 8.18702 0.466181 9.35938Z"></path>
                      </svg>
                    </div>                    
          <p class="mt-5 text-center list-inside text-white font-semibold">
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
            <div>
            <div className="max-w-md mx-auto w-full rounded-xl overflow-hidden transform transition-all hover:scale-100 delay-300 duration-500">
                <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="lg:hidden rounded-xl mb-5 max-w-md mx-auto bg-center bg-contain" width="330" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                <div className="md:flex">
                    <div className="md:shrink-0">
                    </div>
                </div>
                <iframe src="https://discord.com/widget?id=921023335356313600&theme=dark" className="hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-xl bg-contain" width="309" height="500" allowtransparency="true" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe>     
                </div>
            </div>
          </div> */}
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
          <section className="ring-2 ring-blue-500 ring-offset-4 ring-offset-slate-50 dark:ring-offset-slate-900 bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-lg">
          <div className="container flex flex-col justify-center px-4 py-8 mx-auto md:p-8">
            <h2 className="text-2xl font-semibold sm:text-4xl text-white">Frequently Asked <span class="text-indigo-600">Questions</span></h2>
            <p className="mt-4 mb-8 dark:text-gray-400">FAQs Source Code</p>
            <div className="space-y-4">
              <details className="w-full border rounded-lg">
                <summary className="px-4 py-6 focus:outline-none focus-visible:ri text-white">What is Source Code?</summary>
                <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-400">A: Surce Code is a pure code that has been made in such a way and its logic by the <a className="text-purple-600 hover:underline dark:text-purple-500">Premier Crafty</a> and <a className="text-purple-600 hover:underline dark:text-purple-500">Dev Raiden</a> team.</p>
              </details>
              <details className="w-full border rounded-lg">
                <summary className="px-4 py-6 focus:outline-none focus-visible:ri text-white">Can I get a source code?</summary>
                <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-400">Of course you can, you can request to get a source code if you buy a discord bot product that we sell. And also you must obey the applicable regulations if you want to get a source code.</p>
              </details>
              <details className="w-full border rounded-lg">
                <summary className="px-4 py-6 focus:outline-none focus-visible:ri text-white">Are there additional costs if you take the source code?</summary>
                <p className="px-4 py-6 pt-0 ml-4 -mt-4 dark:text-gray-400">There, you can ask further questions on the ticket that you will make later.</p>
              </details>
            </div>
          </div>
        </section>
      <div className="py-10"></div>
    </>
      </>
  )
}
