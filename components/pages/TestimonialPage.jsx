"use client";

import { processContentMentions } from "@/lib/discord/fetch_and_change_message";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

/**
 * @param {{ content: string }} item
 */
const Card = ({ item }) => {
  const { author = {}, content = "" } = item;

  return (
    <article
      aria-label={`Testimonial from ${author.name || "User"}`}
      className="group relative flex select-none flex-col items-center rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-700 p-8 shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:ring-4 hover:ring-color_custom-400"
    >
      {/* Gradient Highlight */}
      <div className="absolute inset-0 -z-10 opacity-0 blur-xl group-hover:opacity-30">
        <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-r from-blue-500 via-teal-400 to-green-300"></div>
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-orange-300"></div>
      </div>

      {/* Avatar Section */}
      <div className="relative mb-4">
        <Image
          alt={author.name || "User Avatar"}
          src={author.avatar || "/default-avatar.png"} // Fallback avatar
          className="pointer-events-none rounded-full object-cover ring-4 ring-color_custom-400"
          width={100}
          height={100}
          unoptimized
          priority={false}
        />
        <div
          aria-label="Verified badge"
          className="absolute -bottom-2 -right-2 rounded-full bg-color_custom-400 p-1 text-xs text-white shadow"
        >
          ✔️
        </div>
      </div>

      {/* Author Name */}
      <span className="text-xl font-semibold text-color_custom-400 group-hover:text-color_custom-500">
        {author.name || "Anonymous"}
      </span>

      {/* Content */}
      <p className="mt-2 text-center italic text-white/90 group-hover:text-white">
        {'"'} {processContentMentions(content)} {'"'}
      </p>

      {/* Separator */}
      <div className="my-4 h-px w-16 bg-color_custom-400 opacity-70"></div>

      {/* Additional Info */}
      <span className="text-sm text-color_custom-300 group-hover:text-color_custom-400">
        {"Customer"}
      </span>
    </article>
  );
};

/**
 * @param {{ dataMessage: any[] }} param0
 */
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Testimonial({ dataMessage }) {
  const [showAll, setShowAll] = useState(false);
  const itemsToShow = showAll ? dataMessage.length : 6;

  return (
    <div className="py-12">
      <h1 className="animate-flip-up text-center text-3xl font-semibold text-white animate-normal animate-once animate-ease-in lg:text-5xl">
        Testimonial
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
      </div>

      <div className="mx-auto mb-[6rem] mt-6 max-w-2xl text-center text-lg font-semibold text-white lg:text-3xl">
        Public testifying about our works
      </div>

      <section className="mt-[5rem] rounded-t-lg py-20">
        <div className="container mx-auto px-6">
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence>
              {dataMessage.slice(0, itemsToShow).map((item, i) => (
                <motion.div
                  key={item.id || i}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                >
                  <Card item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="mt-16 flex justify-center">
            <motion.button
              onClick={() => setShowAll(!showAll)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-lg bg-color_custom-400 px-6 py-2 text-white transition-transform"
              aria-label={showAll ? "Show less testimonials" : "Show more testimonials"}
            >
              {showAll ? "Show Less" : "Show More"}
            </motion.button>
          </div>
        </div>
      </section>
    </div>
  );
}
