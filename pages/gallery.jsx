import Image from "next/image";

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
<div data-hs-carousel='{
    "loadingClasses": "opacity-0",
    "isAutoPlay": true
  }' className="relative">
  <div className="hs-carousel relative overflow-hidden w-full min-h-[350px] bg-white rounded-lg">
    <div className="hs-carousel-body absolute top-0 bottom-0 start-0 flex flex-nowrap transition-transform duration-700 opacity-0">
      <div className="hs-carousel-slide">
        <div className="flex justify-center h-full bg-gray-100 p-6">
        <img src="/img/takberjudul.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        </div>
      </div>
      <div className="hs-carousel-slide">
        <div className="flex justify-center h-full bg-gray-200 p-6">
        <img src="/img/The Pier.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        </div>
      </div>
      <div className="hs-carousel-slide">
        <div className="flex justify-center h-full bg-gray-300 p-6">
        <img src="/img/2.png" width="1024" className="rounded-lg hidden bg-no-repeat bg-center mb-5 mx-auto lg:block rounded-x bg-contain" />
        </div>
      </div>
    </div>
  </div>

  <button type="button" className="hs-carousel-prev hs-carousel:disabled:opacity-50 disabled:pointer-events-none absolute inset-y-0 start-0 inline-flex justify-center items-center w-[46px] h-full text-gray-800 hover:bg-gray-800/[.1]">
    <span className="text-2xl" aria-hidden="true">
      <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path fill-rule="evenodd" d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
      </svg>
    </span>
    <span className="sr-only">Previous</span>
  </button>
  <button type="button" className="hs-carousel-next hs-carousel:disabled:opacity-50 disabled:pointer-events-none absolute inset-y-0 end-0 inline-flex justify-center items-center w-[46px] h-full text-gray-800 hover:bg-gray-800/[.1]">
    <span className="sr-only">Next</span>
    <span className="text-2xl" aria-hidden="true">
      <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
      </svg>
    </span>
  </button>

  <div className="hs-carousel-pagination flex justify-center absolute bottom-3 start-0 end-0 space-x-2">
    <span className="hs-carousel-active:bg-blue-700 hs-carousel-active:border-blue-700 size-3 border border-gray-400 rounded-full cursor-pointer"></span>
    <span className="hs-carousel-active:bg-blue-700 hs-carousel-active:border-blue-700 size-3 border border-gray-400 rounded-full cursor-pointer"></span>
    <span className="hs-carousel-active:bg-blue-700 hs-carousel-active:border-blue-700 size-3 border border-gray-400 rounded-full cursor-pointer"></span>
  </div>
</div>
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
