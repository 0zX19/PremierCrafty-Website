import Image from "next/image";
import React, { useState } from "react";
import FsLightbox from "fslightbox-react";
// import 'lightbox.js-react/dist/index.css'
// import {SlideshowLightbox} from 'lightbox.js-react'

export default function gallery() {
    const [toggler, setToggler] = useState(false);


  return (
    <>
<div className="py-10"></div>
    <div className="md:flex w-full justify-center">
      <img width="600" src="/img/gallery.png" />
      </div>
      <p className="mt-6 animateHeader text-4xl font-extrabold text-center text-white py-20">Gallery</p>
      <div className="py-15"/>
    <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <button onClick={() => setToggler(!toggler)}>
        <div className="grid grid-cols-1 lg:grid-cols-3 col-start-3 col-span-3 gap-x-8 gap-y-4">
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/takberjudul.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/takberjudul.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/The Pier.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/The Pier.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/2.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/2.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/koper.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/koper.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/waifumoe.jpeg" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/waifumoe.jpeg" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/mystic_bubbletea.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/mystic_bubbletea.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/kaijufrenz.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/kaijufrenz.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/cookie.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/cookie.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/Coffee and cookie.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/Coffee and cookie.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/coffee.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/coffee.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
       </div>
	    </button>
			 <FsLightbox
				toggler={toggler}
				sources={[
					'/img/takberjudul.png',
					'/img/The Pier.png',
					'/img/2.png',
                    '/img/koper.png',
                    '/img/waifumoe.jpeg',
                    '/img/mystic_bubbletea.png',
                    '/img/kaijufrenz.png',
                    '/img/cookie.png',
                    '/img/Coffee and cookie.png',
                    '/img/coffee.png',
				]}
			/>
        {/* <SlideshowLightbox className='container mx-auto grid grid-cols-1 lg:grid-cols-3 col-start-3 col-span-3 gap-x-8 gap-y-4' modalClose="clickOutside" showThumbnails={true} imgAnimation="fade" fullScreen={true}>
        <img src="/img/takberjudul.png" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        <img src="/img/The Pier.png" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />     
        <img src="/img/2.png" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        <img src="/img/koper.png" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        <img src="/img/waifumoe.jpeg" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        <img src="/img/mystic_bubbletea.png" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        <img src="/img/kaijufrenz.png" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        <img src="/img/cookie.png" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        <img src="/img/Coffee and cookie.png" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        <img src="/img/coffee.png" width="1024" className="rounded-lg w-full bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        </SlideshowLightbox> */}
        {/* <div className="grid grid-cols-1 lg:grid-cols-3 col-start-3 col-span-3 gap-x-8 gap-y-4">
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/takberjudul.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/takberjudul.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/The Pier.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/The Pier.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/2.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/2.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/koper.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/koper.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/waifumoe.jpeg" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/waifumoe.jpeg" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/mystic_bubbletea.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/mystic_bubbletea.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/kaijufrenz.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/kaijufrenz.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/cookie.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/cookie.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/Coffee and cookie.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/Coffee and cookie.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
            <div className="max-w-lg lg:mx-auto md:mx-auto mx-auto w-full overflow-hidden hover:scale-100">
                <img src="/img/coffee.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
                <img src="/img/coffee.png" width="445" height="400" className="rounded-lg lg:hidden mb-5 mx-auto" />
            </div>
       </div> */}
       <div className="py-10"></div>
    </>
  )
  }
