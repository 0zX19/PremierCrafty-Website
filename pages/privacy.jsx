import Image from "next/image";
export default function Privacy() {

    return (
        <div>
            <div className="w-full my-10">
            <div className="flex w-full justify-center">
      <img width="400" src="/img/Privacy Policy.png" />
      </div>
      <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[22vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
            </div>
            <h1 className="animateHeader text-4xl font-extrabold text-center text-white">
            Privacy Policy
            </h1>
            <div className="w-full py-4"/>
            <div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-lg shadow-blue-500 overflow-hidden md:max-w-2xl">
                <div class="md:flex">
                    <div class="md:shrink-0">
                    </div>
                    <div class="overscroll-auto p-8">
                    <p class="mt-2 text-left list-inside text-white text-sans font-bold">
                    1. Access to Data is only permitted to Bot's developers, and only in the scope required for the development, testing, and implementation of features for Bot. Data is not sold, provided to, or shared with any third party, except where required by law or a Terms of Service agreement.
                    <div class="p-4"/>
                    2. All data is stored in the database depending on the features ordered by the customer. And we're not going to do anything bad to that data.
                    <div class="p-4"/>
                    3. Orders other than discord bot, we only store sales data, never store user data.
                    </p>
                    </div>
                </div>
                </div>
            </div>
            </div>
    );
};
