import { Developers, Owner, StaffUsers } from "@/lib/list/list_ourteam";
import Image from "next/image";
import Link from "next/link";

export default function StaffClient({ dev, owner, staff }) {
  const Card = ({ items, originalData }) => {
    return items.map((item, i) => {
      const { avatar, name } = item;
      const { role, socialMedia } = originalData.find((o) => o.id === item.id);

      const IfSMNotFound = !socialMedia || (socialMedia && !socialMedia.length);

      return (
        <div
          key={i}
          className="group flex flex-col items-center rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:ring-4 hover:ring-color_custom-400"
        >
          {/* Gradient Highlight */}
          <div className="absolute inset-0 -z-10 opacity-0 blur-xl group-hover:opacity-30">
            <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-r from-blue-500 via-teal-400 to-green-300"></div>
            <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-orange-300"></div>
          </div>

          <Image
            height={1000}
            width={1000}
            className="pointer-events-none h-40 w-40 rounded-full object-cover ring-4 ring-blue-500"
            src={avatar}
            unoptimized
            priority
            alt={name + "_avatar"}
          />
          <h1 className="mt-4 text-2xl font-semibold capitalize text-white group-hover:text-white dark:text-white">
            {name}
          </h1>
          <p className="mt-2 capitalize text-yellow-300">{role}</p>
          <div
            className="mx-auto mt-3 flex justify-center"
            aria-disabled={IfSMNotFound}
          >
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
          </div>
          <div
            className="mt-3 flex gap-4"
            aria-disabled={IfSMNotFound}
          >
            {!IfSMNotFound &&
              socialMedia.map(({ icon, url }, i) => {
                return (
                  <Link
                    key={i}
                    target="_blank"
                    rel="norefferer"
                    href={url}
                    className="text-gray-400 shadow-lg transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:text-gray-900 dark:hover:text-white"
                  >
                    <Image
                      width={500}
                      height={500}
                      alt={icon + "_icon"}
                      src={icon}
                      unoptimized={true}
                      className={`h-6 w-6 text-white`}
                    />
                  </Link>
                );
              })}
          </div>
        </div>
      );
    });
  };

  return (
    <div className="py-12">
      <h1 className="animate-flip-up text-center text-5xl font-semibold capitalize text-white animate-normal animate-once animate-ease-in dark:text-white">
        Staff & Teams
      </h1>

      <div className="mx-auto mt-6 flex justify-center">
        <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
        <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
        <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
      </div>

      <p className="mx-auto mt-6 max-w-2xl animate-flip-up text-center text-3xl font-semibold text-white animate-normal animate-once animate-ease-in dark:text-white lg:text-3xl">
        These are our staff and developers who work hard in their respective
        fields
      </p>

      <div className="py-20 pt-20" />

      {/* OWNER SECTION */}
      <div className="container mx-auto px-10 py-10">
        <div className="max-w-xl">
          <h3 className="text-3xl font-semibold text-white sm:text-4xl">
            Owner
          </h3>
          <div className="mx-auto mt-2">
            <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
            <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
            <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
          </div>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-1 xl:mt-16 xl:grid-cols-1">
          <Card
            items={owner}
            originalData={Owner}
          />
        </div>
      </div>

      {/* DEVELOPER SECTION */}
      <section className="rounded-t-lg">
        <div className="container mx-auto px-6 py-20">
          <div className="max-w-xl">
            <h3 className="text-3xl font-semibold text-white sm:text-3xl">
              Our Executive Developer
            </h3>
            <div className="mx-auto mt-2">
              <span className="inline-block h-1 w-40 rounded-full bg-blue-500"></span>
              <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500"></span>
              <span className="inline-block h-1 w-1 rounded-full bg-blue-500"></span>
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
            <Card
              items={dev}
              originalData={Developers}
            />
          </div>
        </div>
      </section>
      {/* Our Executive Staff SECTION */}
      <section className="rounded-b-lg">
        <div className="container mx-auto px-6 py-10">
          <div className="max-w-xl">
            <h3 className="text-3xl font-semibold text-white sm:text-4xl">
              Our Executive Staff
            </h3>
            <div className="mx-auto mt-2">
              <span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
              <span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
              <span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
            </div>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
            <Card
              items={staff}
              originalData={StaffUsers}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
