import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";

export default function Commands() {
  return (
    <>
     <div className="flex w-full justify-center">
      <img width="600" src="/img/bck3.png" />
      </div>
        <p className="animateHeader text-4xl font-extrabold text-center text-white"><i className={`fa fa-gear text-2xl text-amber-500`}/> Commands List</p>
     <div className="flex flex-row w-full h-auto lg:h-91 my-14 lg:my-45 bg-gradient-to-br lg:px-30 from-neutral-900/90 flex items-center justify-start to-neutral-900/50 rounded-lg p-1 shadow-md col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6 text-center">
           <div className="col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
           <div>
             <div className="text-white">
               <p className="text-xl font-semibold mt-5" width="9"><i className={`text-2xl text-amber-500 fa fa-star`} aria-hidden="true"/> Fun</p>
               <p className="text-gray-500 line-clamp-5" width="10">8ball, connect4, cry, dadjokes, fightgame, hug, kiss, meme, pat, punch, quote, rps, slap, slot, snake, youtube</p>
             </div>
           </div>
           <div>
             <div className="text-white">
               <p className="text-xl font-semibold mt-5" width="9"><i className={`text-2xl text-amber-500 fa fa-info`} aria-hidden="true"/> Info</p>
               <p className="text-gray-500 line-clamp-5" width="10">avatar, bot-info, emoji-info, ping, rolelist, server, uptime, user-info, weather, wikipedia</p>
             </div>
           </div>
           <div>
             <div className="text-white">
               <p className="text-xl font-semibold mt-5" width="9"><i className={`text-2xl text-amber-500 fa fa-cog`} aria-hidden="true"/> Moderation</p>
               <p className="text-gray-500 line-clamp-5" width="10">ban, kick, nickname, purge, timeout-remove, timeout, unban</p>
             </div>
           </div>
           <div>
             <div className="text-white">
               <p className="text-xl font-semibold mt-5" width="9"><i className={`text-2xl text-amber-500 fa fa-gavel`} aria-hidden="true"/> Anti Swear</p>
               <p className="text-gray-500 line-clamp-5" width="10">add-word, list-words, remove-word</p>
             </div>
           </div>
           <div>
            <div className="text-white">
               <p className="text-xl font-semibold mt-5" width="9"><i className={`text-2xl text-amber-500 fa fa-wrench`} aria-hidden="true"/> Music</p>
               <p className="text-gray-500 line-clamp-5" width="10">autoplay, filter, join, leave, loop, lyrics, nowplaying, pause, play, playskip, previous, queue, remove, replay, resume, seek, shuffle, skip, skipto, stop, volume</p>
             </div>
           </div>
           <div>
            <div className="text-white">
               <p className="text-xl font-semibold mt-5" width="9"><i className={`text-2xl text-amber-500 fa fa-wrench`} aria-hidden="true"/> Utilities</p>
               <p className="text-gray-500 line-clamp-5" width="10">bugreport, calculate, color, emolist, help, invite, prefix, sudo, translate, restart</p>
             </div>
           </div>
           <div>
           <div className="text-white">
               <p className="text-xl font-semibold mt-5" width="9"><i className={`text-2xl text-amber-500 fa fa-user`} aria-hidden="true"/> Welcome</p>
               <p className="text-gray-500 line-clamp-5" width="10">disableleaverchannel, disablewelcomechannel, greet-welcome, setchannel, set-image-welcome, setmessage</p>
             </div>
           </div>
           <div>
            <div className="text-white">
               <p className="text-xl font-semibold mt-5" width="9"><i className={`text-2xl text-amber-500 fa fa-gift`} aria-hidden="true"/> Giveaways</p>
               <p className="text-gray-500 line-clamp-5" width="10">ga-create, ga-edit, ga-end, ga-list, ga-reroll, ga-start</p>
             </div>
           </div>
           <div>
           <div className="text-white">
               <p className="text-xl font-semibold mt-5" width="9"><i className={`text-2xl text-amber-500 fa-solid fa-radio`} aria-hidden="true" /> Radio Stations</p>
               <p className="text-gray-500 line-clamp-5" width="10">disconnect-radio, radio-list, play-radio</p>
             </div>
           </div>
          </div>
       </div>

    </>
  )
  }
