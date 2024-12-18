import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FaqClient() {
  return (
    <div className="py-12">
      <h1 className="animate-flip-up text-center text-2xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in dark:text-white lg:text-5xl">
        Frequently Asked{" "}
        <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
          Questions
        </span>
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
      </div>

      <h3 className="mx-auto mt-6 max-w-2xl animate-flip-up text-center text-2xl font-semibold text-gray-500 animate-normal animate-once animate-ease-in dark:text-gray-300">
        FAQs Source Code
      </h3>

      <div className="container relative mx-auto mb-24 mt-20 grid grid-cols-1 flex-col items-center py-6 sm:grid-cols-1 sm:py-5 md:flex-row md:px-5">
        <section className="w-full rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 ring-4 ring-blue-500">
          <div className="container mx-auto flex flex-col justify-center px-4 py-8 md:p-8">
            <div className="space-y-4">
              <Accordion
                type="single"
                collapsible={true}
                className="w-full"
              >
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <span className="text-lg text-white">
                      What is Source Code?
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-white/70">
                      Source Code is a pure code that has been made in such a
                      way and its logic by the{" "}
                      <span className="text-purple-600 hover:underline dark:text-purple-500">
                        Premier Crafty
                      </span>{" "}
                      and{" "}
                      <span className="text-purple-600 hover:underline dark:text-purple-500">
                        Dev Raiden
                      </span>{" "}
                      team.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>
                    <span className="text-lg text-white">
                      Can I get a source code?
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-white/70">
                      Of course you can, you can request to get a source code if
                      you buy a discord bot product that we sell. And also you
                      must obey the applicable regulations if you want to get a
                      source code.
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>
                    <span className="text-lg text-white">
                      Are there additional costs if you take the source code?
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-white/70">
                      There, you can ask further questions on the ticket that
                      you will make later.
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
