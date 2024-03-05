import Image from "next/image";
<<<<<<< HEAD
export default function Privacy() {
  return (
    <>
=======

export default function Privacy() {
  return (
    <div className="mb-32">
>>>>>>> 2e618ce (Refactor loading screen and gallery page)
      <div className="my-10 w-full">
        <div className="w-full justify-center md:flex">
          <Image
            alt=""
<<<<<<< HEAD
            height="600"
            width="600"
            src="/img/Terms of Services.png"
          />
        </div>
      </div>
      <h1 className="animateHeader text-center text-4xl font-extrabold text-white">
        Terms Of Service
      </h1>
      <div className="py-10" />
      <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 shadow-lg shadow-blue-500 md:max-w-2xl">
        <div className="md:flex">
          <div className="overscroll-auto p-8">
            <p className="text-sans mt-2 list-inside text-left font-bold text-white">
            1. By ordering in our shop, you agree that you have read,
                understood, and accepted these terms.
                <div className="p-4" />
                2. You are strictly prohibited to use our bot or any features
                against the ToS of discord or for illegal purposes
                <div className="p-4" />
                3 Especially for discord bots, we refuse to work on projects
                that harm other parties, such as spamming, scamming, and others
                <div className="p-4" />
                4. All source code that we sell is entirely made by the Premier
                Crafty's team and licensed.
                <div className="p-4" />
                5. We are not responsible for errors or bugs if the customer
                modifies the previously agreed code.
                <div className="p-4" />
                6. All source code that we sell is not for resale.
                <div className="p-4" />
                7. We will take strict action against users who violate this
                term of services.
            </p>
          </div>
        </div>
      </div>
      <div className="py-10" />
    </>
=======
            height={600}
            width={600}
            src="/img/Terms of Services.png"
            className="pointer-events-none"
          />
        </div>
      </div>

      <h1 className="animateHeader text-center text-4xl font-extrabold text-white">
        Terms Of Service
      </h1>

      <div className="mx-auto my-10 max-w-md overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 shadow-lg shadow-blue-500 md:max-w-2xl">
        <div className="overscroll-auto p-8 md:flex">
          <div className="text-sans mt-2 list-inside text-left font-bold text-white">
            <div className="pb-3">
              1. By ordering in our shop, you agree that you have read,
              understood, and accepted these terms.
            </div>
            <div className="py-3">
              2. You are strictly prohibited to use our bot or any features
              against the ToS of discord or for illegal purposes
            </div>
            <div className="py-3">
              3 Especially for discord bots, we refuse to work on projects that
              harm other parties, such as spamming, scamming, and others
            </div>
            <br />
            <div className="py-3">
              4. All source code that we sell is entirely made by the Premier
              Crafty&apos;s team and licensed.
            </div>
            <br />
            <div className="py-3">
              5. We are not responsible for errors or bugs if the customer
              modifies the previously agreed code.
            </div>
            <br />
            <div className="py-3">
              6. All source code that we sell is not for resale.
            </div>
            <br />
            <div className="py-3">
              7. We will take strict action against users who violate this term
              of services.
            </div>
          </div>
        </div>
      </div>
    </div>
>>>>>>> 2e618ce (Refactor loading screen and gallery page)
  );
}
