import Image from "next/image";
import { Carousel, IconButton } from "@material-tailwind/react";

export default function gallery() {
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
        <Carousel
      className="rounded-xl"
      prevArrow={({ handlePrev }) => (
        <IconButton
          variant="text"
          color="white"
          size="lg"
          onClick={handlePrev}
          className="!absolute top-2/4 left-4 -translate-y-2/4"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
        </IconButton>
      )}
      nextArrow={({ handleNext }) => (
        <IconButton
          variant="text"
          color="white"
          size="lg"
          onClick={handleNext}
          className="!absolute top-2/4 !right-4 -translate-y-2/4"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-6 w-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
            />
          </svg>
        </IconButton>
      )}
    >
      <img
        src="/img/takberjudul.png"
        alt="image 1"
        className="h-full w-full object-cover"
      />
      <img
        src="/img/The Pier.png"
        alt="image 2"
        className="h-full w-full object-cover"
      />
      <img
        src="/img/2.png"
        alt="image 3"
        className="h-full w-full object-cover"
      />
    </Carousel>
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
