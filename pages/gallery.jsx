import Image from "next/image";

export default function gallery() {
  return (
    <>
<div className="py-10"></div>
<div className="w-full my-10">
    <div className="md:flex w-full justify-center">
      <img width="500" src="/img/gallery.png" />
      </div>
      <p className="mt-6 animateHeader text-4xl font-extrabold text-center text-white">Gallery</p>
    </div>
    <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[13vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div id="default-carousel" className="relative w-full" data-carousel="slide">
    {/* <!-- Carousel wrapper --> */}
    <div className="relative h-56 overflow-hidden rounded-lg md:h-96">
         {/* <!-- Item 1 --> */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <img src="/img/takberjudul.png" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..."/>
        </div>
        {/* <!-- Item 2 --> */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <img src="/img/The Pier.png" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..."/>
        </div>
        {/* <!-- Item 3 --> */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <img src="/img/2.png" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..."/>
        </div>
        {/* <!-- Item 4 --> */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <img src="/img/koper.png" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..."/>
        </div>
        {/* <!-- Item 5 --> */}
        <div className="hidden duration-700 ease-in-out" data-carousel-item>
            <img src="/img/waifumoe.jpeg" className="absolute block w-full -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" alt="..."/>
        </div>
    </div>
    {/* <!-- Slider indicators --> */}
    <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3 rtl:space-x-reverse">
        <button type="button" className="w-3 h-3 rounded-full" aria-current="true" aria-label="Slide 1" data-carousel-slide-to="0"></button>
        <button type="button" className="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 2" data-carousel-slide-to="1"></button>
        <button type="button" className="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 3" data-carousel-slide-to="2"></button>
        <button type="button" className="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 4" data-carousel-slide-to="3"></button>
        <button type="button" className="w-3 h-3 rounded-full" aria-current="false" aria-label="Slide 5" data-carousel-slide-to="4"></button>
    </div>
    {/* <!-- Slider controls --> */}
    <button type="button" className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" data-carousel-prev>
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
            <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 1 1 5l4 4"/>
            </svg>
            <span className="sr-only">Previous</span>
        </span>
    </button>
    <button type="button" className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none" data-carousel-next>
        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
            <svg className="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/>
            </svg>
            <span className="sr-only">Next</span>
        </span>
    </button>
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
