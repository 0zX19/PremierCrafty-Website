import Image from "next/image";

export default function Tos() {
  return (
    <div>
      <div className="py-10"></div>
            <div className="w-full my-10">
            <div className="flex w-full justify-center">
      <img width="500" src="/img/bck4.png" />
      </div>
            </div>
            <div className="py-4 mt-8 max-w-3xl mx-auto">
            <h1 className="py-7 animateHeader text-4xl font-extrabold text-center text-white">
              Terms of Services
            </h1>
            </div>
            <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
      <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
        <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[22vw] h-[90vw] grayscale -rotate-9">
        <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
        </div>
            <div className="py-4"/>
            <div>
            <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
                <div class="md:flex">
                    <div class="md:shrink-0">
                    </div>
                    <div class="p-8">
                    <p class="mt-2 text-left list-inside text-white">
                      1. By ordering in our shop, you agree that you have read, understood, and accepted these terms. 
                      <div class="p-4"/>
                      2. You are strictly prohibited to use our bot or any features against the ToS of discord or for illegal purposes
                      <div class="p-4"/>
                      3 Especially for discord bots, we refuse to work on projects that harm other parties, such as spamming, scamming, and others
                      <div class="p-4"/>
                      4. All source code that we sell is entirely made by the Premier Crafty's team and licensed.
                      <div class="p-4"/>
                      5. We are not responsible for errors or bugs if the customer modifies the previously agreed code.
                      <div class="p-4"/>
                      6. All source code that we sell is not for resale.
                      <div class="p-4"/>
                      7. We will take strict action against users who violate this term of services.
                    </p>
                    </div>
                </div>
                </div>
            </div>
            <div className="py-10"></div>
    </div>
  );
}
