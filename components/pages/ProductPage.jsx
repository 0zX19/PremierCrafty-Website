"use client";

import { products, productsHosting } from "@/lib/list_product";
import Image from "next/image";
import Link from "next/link";

export default function Product() {
  const Card = ({ items }) => {
    return items.map((item, id) => {
      const { description, image } = item;

      const alt = image.toLowerCase().replace(" ", "_") + "_image";

      return (
        <div
          key={"product-" + id}
          className="w-auto place-content-center justify-evenly rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 p-4 shadow-lg transition-all duration-200 hover:shadow-xl vm:w-[19rem] md:w-[22rem] lg:w-[19rem] xl:w-[25rem] 2xl:w-[28rem]"
        >
          <div>
            <Image
              src={image}
              alt={alt}
              width={500}
              height={500}
              className="pointer-events-none mx-auto h-auto w-full cursor-pointer rounded-lg object-cover"
            />
          </div>

          <div className="mt-4 flex flex-col gap-1 px-4">
            <h2
              className="text-lg font-semibold text-indigo-500"
              style={{ overflow: "auto" }}
            >
              {description}
            </h2>
          </div>

          <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
            <Link href="/contactus">
              <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                <span className="text-base">Add to Cart</span>
              </button>
            </Link>
          </div>
        </div>
      );
    });
  };

  const CardHosting = ({ items }) => {
    return items.map((item, id) => {
      const { description, image, prices } = item;

      const alt = image.toLowerCase().replace(" ", "_") + "_image";

      return (
        <div
          key={"hosting-" + id}
          className="mb-24 mt-10 flex w-auto items-center justify-center"
        >
          <article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
            <div>
              <Image
                src={image}
                alt={alt}
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col gap-1 px-4">
              <h2
                className="text-lg font-semibold text-indigo-500"
                style={{ overflow: "auto" }}
              >
                {description}
              </h2>

              {prices.map(({ amount, period }, i) => {
                return (
                  <span key={i} className="text-lg font-semibold">
                    {amount}
                    <span className="text-sm font-semibold text-gray-400 dark:text-gray-400">
                      /{period}
                    </span>
                  </span>
                );
              })}
            </div>

            <div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
              <Link href="/contactus">
                <button className="flex w-full cursor-pointer items-center justify-between font-bold text-gray-800 dark:text-gray-50">
                  <span className="text-base">Add to Cart</span>
                </button>
              </Link>
            </div>
          </article>
        </div>
      );
    });
  };

  return (
    <div className="mb-[16rem] mt-[15rem]">
      <div className="my-[10rem]">
        <h1 className="animate-flip-up text-center text-3xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-5xl dark:text-white">
          Our Products
        </h1>

        <div className="mx-auto mt-6 flex justify-center">
          <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
          <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
          <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
        </div>

        <div className="lg:text-1xl mx-auto mt-6 max-w-2xl animate-flip-up text-center text-2xl font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white">
          We guarantee and protect the privacy and security of your data by
          using the latest and best technology.
        </div>
      </div>

      <>
        <div className="mt-15 mx-auto max-w-3xl">
          <div className="w-full">
            <div className="w-full justify-center md:flex">
              <Image
                src="/img/hosting.png"
                alt="hosting_image"
                width={500}
                height={500}
                className="h-59 w-59 object-cover"
              />
            </div>
          </div>

          <h1 className="text-center text-2xl font-semibold capitalize text-white lg:text-3xl dark:text-white">
            Hosting Bot
          </h1>

          <div className="mx-auto mt-6 flex justify-center">
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
          </div>
        </div>

        <section className="rounded-t-lg">
          <div className="container mx-auto px-6">
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-2">
              <CardHosting items={productsHosting} />
            </div>
          </div>
        </section>
      </>

      <>
        <div className="mt-15 mx-auto max-w-3xl py-20">
          <div className="my-11 w-full">
            <div className="w-full justify-center md:flex">
              <Image
                src="/img/keranjang2.png"
                alt="card_image"
                width={500}
                height={500}
                className="h-50 w-50 object-cover"
              />
            </div>
          </div>

          <h1 className="text-center text-2xl font-semibold capitalize text-white lg:text-3xl dark:text-white">
            Shop Showcase
          </h1>

          <div className="mx-auto mt-6 flex justify-center">
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
          </div>
        </div>

        <section className="mt-4 rounded-t-lg">
          <div className="container mx-auto px-6">
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
              <Card items={products} />
            </div>
          </div>
        </section>
      </>
    </div>
  );
}
