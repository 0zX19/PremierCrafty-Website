import Image from "next/image";
export default function Privacy() {
  return (
    <>
      <div className="my-10 w-full">
        <div className="w-full justify-center md:flex">
          <Image
            alt=""
            height="600"
            width="600"
            src="/img/Privacy Policy.png"
          />
        </div>
      </div>
      <h1 className="animateHeader text-center text-4xl font-extrabold text-white">
        Privacy Policy
      </h1>
      <div className="py-10" />
      <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 shadow-lg shadow-blue-500 md:max-w-2xl">
        <div className="md:flex">
          <div className="overscroll-auto p-8">
            <p className="text-sans mt-2 list-inside text-left font-bold text-white">
              1. Access to Data is only permitted to Bot&apos;s developers, and
              only in the scope required for the development, testing, and
              implementation of features for Bot. Data is not sold, provided to,
              or shared with any third party, except where required by law or a
              Terms of Service agreement.
              <div className="p-4" />
              2. All data is stored in the database depending on the features
              ordered by the customer. And we&apos;re not going to do anything
              bad to that data.
              <div className="p-4" />
              3. Orders other than discord bot, we only store sales data, never
              store user data.
            </p>
          </div>
        </div>
      </div>
      <div className="py-10" />
    </>
  );
}
