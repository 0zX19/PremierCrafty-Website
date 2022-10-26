import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";

export default function Contact() {
  return (
    <>
      <div className="py-20">
      <div className="w-full my-10">
            <div className="flex w-full justify-center">
      <img width="500" src="/img/bck4.png" />
      </div>
                <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
                    <i className="fal fa-phone text-amber-400 mr-2"/> Contact me
                    <p className="text-xl text-white/50 font-normal text-center mb-5">Other addresses where you can contact me.</p>
                </h1>
            </div>
        <div className=" flex justify-center flex-col items-center">
            <div className="max-w-lg w-full">
                <a target="_blank" rel="norefferer" href=" https://instagram.com/andrih_19/">
                    <div className="flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-instagram fa-2x text-white/50`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">@andrih_19</p>
                    </div>
                </a>
                <a target="_blank" rel="norefferer" href="https://discord.com/users/795708124442918913">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-discord fa-2x text-white/50`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">Λndri Hermawan#8493</p>
                    </div>
                </a>
                <a href="chevlax.ab@gmail.com">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-envelope fa-2x text-white/50`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">chevlax.ab@gmail.com</p>
                    </div>
                </a>
                <a href="https://github.com/andrihermawan1997">
                    <div className="mt-2 flex justify-between bg-zinc-500/5 hover:bg-zinc-500/10 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                        <i className={`fa-brands fa-github fa-2x text-white/50`} />
                        <p className="text-white/50 hover:text-white hover:underline transform duration-200">andrihermawan1997</p>
                    </div>
                </a>
            </div>
        </div>
      </div>
    </>
  )
  }
