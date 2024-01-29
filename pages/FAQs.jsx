// import Link from "next/link";
// import Image from "next/image";
// import Tippy from '@tippyjs/react';

// export default function FAQs() {
	
//   return (
//     <>
//     <div className="py-25"></div>
//       <div>
//            <div className="py-4 mt-8 max-w-3xl mx-auto">
//             <h1 className="animateHeader text-4xl font-extrabold text-center text-white">
//               Frequently Asked Questions
//               </h1>
//             </div>
//             <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
//       <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
//         </div>
//         <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[22vw] h-[90vw] grayscale -rotate-9">
//         <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
//         </div>
//             <div class="max-w-md mx-auto bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 rounded-xl shadow-md overflow-hidden md:max-w-2xl">
//                 <div class="md:flex">
//                     <div class="p-8">
//                     <h1 class="animateHeader text-white text-xl font-semibold mt-3 list-inside text-sky-300/100 text-opacity-50">FAQs Source Code</h1>
//                     <p class="mt-5 text-left list-inside text-gray-600 dark:text-gray-400 font-semibold">
//                     <p class="text-white">Q: What is Source Code?</p>
//                     A: Surce Code is a pure code that has been made in such a way and its logic by the <a className="text-purple-600 hover:underline dark:text-purple-500">Premier Crafty</a> and <a className="text-purple-600 hover:underline dark:text-purple-500">Dev Raiden</a> team.
//                     <div className="py-2"></div>
//                     <p class="text-white">Q: Can I get a source code?</p>
//                     A: Of course you can, you can request to get a source code if you buy a discord bot product that we sell. And also you must obey the applicable regulations if you want to get a source code. 
//                     <div className="py-2"></div>
//                     <p class="text-white">Q: Are there additional costs if you take the source code?</p>
//                     A: There, you can ask further questions on the ticket that you will make later.
//                     </p>
//                     </div>
//                 </div>
//                 </div>
//             </div>
//             <div className="py-25"></div>
//       </>
//   )
// }
import Image from "next/image";
import InnerPageContainer from "../components/Static/InnerPageContainer";
const faqsData =  [
    {"question": "What is Source Code?", answer: "Surce Code is a pure code that has been made in such a way and its logic by the Premier Crafty and Dev Raiden team."},
    {"question": "Can I get a source code?", answer: " Of course you can, you can request to get a source code if you buy a discord bot product that we sell. And also you must obey the applicable regulations if you want to get a source code."},
    {"question": "Are there additional costs if you take the source code?", answer: "There, you can ask further questions on the ticket that you will make later."},
    
]

export default function Page() {
    return (
      <>
      <InnerPageContainer title="FAQs Source Code">
            {
                    faqsData.map((f,k) => {
                        return(
                            <div className="collapse bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 md:mx-12  my-8 rounded-lg" key={k}>
                                      <div style={{ zIndex: '-1' }} className="hidden xl:block undrag pointer-events-none opacity-10 -left-[10vw] absolute top-[8vw] h-[35vw] flex-shrink-0 grayscale rotate-[1deg]">
                              <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
                                </div>
                                <div style={{ zIndex: '-1' }} className="hidden xl:block undrag opacity-10 pointer-events-none -right-[15vw] absolute top-[22vw] h-[90vw] grayscale -rotate-9">
                                <Image width="600" height="600" src="/img/crafty.png" className="rounded-full" />
                                </div>
                                <input type="checkbox" />
                                <div className="collapse-title text-xl font-medium">
                                    {f.question}
                                </div>
                                <div className="collapse-content">
                                    <p>{f.answer}</p>
                                </div>
                            </div>
                        )
                    })
                }
            
      </InnerPageContainer>
      </>
    )
  }
