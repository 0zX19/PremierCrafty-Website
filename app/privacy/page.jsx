import Image from "next/image";

export default function Privacy() {
  return (
    <div className="mb-[16rem] mt-[8rem]">
      <div className="my-10">
        <div className="my-10 w-full">
          <div className="w-full justify-center md:flex">
            <Image
              alt=""
              height="600"
              width="600"
              src="/img/Privacy Policy.png"
              className="pointer-events-none"
            />
          </div>
        </div>
        <div className="py-10" />
        <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 shadow-lg shadow-blue-500 md:max-w-2xl">
          <div className="md:flex">
            <div className="overscroll-auto p-8">
              <p className="text-sans mt-2 list-inside text-left font-bold text-white">
                <div className="pb-3">
                  1. Access to Data is only permitted to Bot&apos;s developers,
                  and only in the scope required for the development, testing, and
                  implementation of features for Bot. Data is not sold, provided
                  to, or shared with any third party, except where required by law
                  or a Terms of Service agreement.
                </div>
                <div className="py-4">
                  2. Data is stored in a secure database, and all reasonable
                  measures are taken to protect the data from unauthorized access,
                  use, or disclosure.
                </div>
                <div className="py-4">
                  3. Data is stored for the duration of the Bot&apos;s operation
                  and is deleted when no longer required for the purpose of
                  development, testing, and implementation of features for Bot.
                </div>
              </p>
            </div>
          </div>
        </div>
        <div className="py-10" />
        </div>
    </div>
  );
}
