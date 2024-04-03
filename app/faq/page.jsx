import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { motion, useAnimation } from "framer-motion";

export default function FAQs() {
  return (
    <div className="mb-[10rem] mt-[10rem]">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        whileInView={{
          y: 0,
          opacity: 1,
          transition: { duration: 0.7, delay: 0.4 },
        }}
        className="mb-[14rem] mt-[2rem]"
      >
        <h2 className="animate-flip-up text-center text-3xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-7xl dark:text-white">
          Frequently Asked{" "}
          <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
            Questions
          </span>
        </h2>

        <div className="mx-auto mb-2 mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
        </div>

        <div className="relative mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center py-20 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
          <section className="w-full rounded-lg bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 ring-4 ring-blue-500">
            <div className="container mx-auto flex flex-col justify-center px-4 py-8 md:p-8">
              <p className="mb-8 mt-4 text-gray-400 dark:text-gray-400">
                FAQs Source Code
              </p>

              <div className="space-y-4">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What is Source Code?</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-white/50">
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
                      Can I get a source code?
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-white/50">
                        Of course you can, you can request to get a source code
                        if you buy a discord bot product that we sell. And also
                        you must obey the applicable regulations if you want to
                        get a source code.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>
                      Are there additional costs if you take the source code?
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-white/50">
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
      </motion.div>
    </div>
  );
}
