import Image from "next/image";
import { Testi } from "@/lib/list_testimoni";


export default function feedback() {
  const Card = ({ items }) => {
    return (items || []).map(({ avatar, description, name }, i) => {

      return (
        <div
          key={i}
          className="group flex flex-col items-center rounded-xl bg-gradient-to-r from-neutral-800 to-neutral-800 p-8 shadow-lg hover:shadow-xl"
        >
          <Image
            height={1000}
            width={1000}
            className="rounded-lg transition duration-700 ease-in-out"
            src={avatar}
            alt={name + "_avatar"}
          />
          <h1 className="mt-4 text-2xl font-semibold capitalize text-indigo-500">
            {name}
          </h1>
          <p className="mt-2 capitalize text-white/90">{description}</p>
        </div>
      );
    });
  };



  return (
    <>
      <div className="mt-5 py-20" />
      <h1 className="animate-flip-up text-center text-2xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in lg:text-3xl dark:text-white">
        Testimonial
      </h1>
      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
      </div>
      <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white">
        public testifying about our works
      </p>
      <div className="py-20" />
      <section className="rounded-t-lg">
        <div className="container mx-auto px-6 py-20">
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
            <Card items={Testi} />
          </div>
        </div>
      </section>
      <div className="py-10"></div>
    </>
  );
}
