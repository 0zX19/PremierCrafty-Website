import Head from 'next/head'
import Image from 'next/image'
import swr from '../lib/swr';
export default function Staff() {

  return (
    <>
<div className="py-20">
        <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
            <i className="text-amber-400 mr-2 fa-sharp fa-solid fa-code"/> Developer
        </h1>
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl justify-start">
                    <div className="md:flex">
                        <div className="md:shrink-0">
                        <img className="h-48 w-full object-cover md:h-full md:w-48" src="/img/andri.jpg" alt="Modern building architecture"/>
                        </div>
                        <div className="p-8">
                        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Company retreats</div>
                        <a href="#" className="block mt-1 text-lg leading-tight font-medium text-black hover:underline">Incredible accomodation for your team</a>
                        <p className="mt-2 text-slate-500">Looking to take your team away on a retreat to enjoy awesome food and take in some sunshine? We have a list of places to do just that.</p>
                        <a href=" https://instagram.com/andrih_19/">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-instagram fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Instagram</p>
                            </div>
                        </a>
                        <a href="https://discord.com/users/795708124442918913">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-discord fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Discord</p>
                            </div>
                        </a>
                        <a href="https://github.com/andrihermawan1997">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-github fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Github</p>
                            </div>
                        </a>
                        </div>
                    </div>
        </div>
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl justify-start">
                    <div className="md:flex">
                        <div className="md:shrink-0">
                        <img className="h-48 w-full object-cover md:h-full md:w-48" src="/img/andri.jpg" alt="Modern building architecture"/>
                        </div>
                        <div className="p-8">
                        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Company retreats</div>
                        <a href="#" className="block mt-1 text-lg leading-tight font-medium text-black hover:underline">Incredible accomodation for your team</a>
                        <p className="mt-2 text-slate-500">Looking to take your team away on a retreat to enjoy awesome food and take in some sunshine? We have a list of places to do just that.</p>
                        <a href=" https://instagram.com/andrih_19/">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-instagram fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Instagram</p>
                            </div>
                        </a>
                        <a href="https://discord.com/users/795708124442918913">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-discord fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Discord</p>
                            </div>
                        </a>
                        <a href="https://github.com/andrihermawan1997">
                            <div className="mt-2 text-white-500/70 flex justify-between bg-zinc-500/100 hover:bg-zinc-500/80 transition-all duration-200 px-4 py-2 rounded-lg items-center">
                                <i className={`fa-brands fa-github fa-2x text-white/150`} />
                                <p className="text-white/150 hover:text-white hover:underline transform duration-200">Github</p>
                            </div>
                        </a>
                        </div>
                    </div>
        </div>
</div>

    </>
  )
  }
