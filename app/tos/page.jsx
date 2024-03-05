import Image from "next/image";
export default function Tos() {
  return (
    <div>
      <div className="my-10 w-full">
      <div className="w-full justify-center md:flex">
          <Image
            alt=""
            height="600"
            width="600"
            src="/img/Terms of Services.png"
          />
        </div>
      </div>
      <h1 className="animateHeader text-center text-4xl font-extrabold text-white">
        Terms of Services
      </h1>
      <div className="py-10" />
      <div>
        <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 shadow-lg shadow-blue-500 md:max-w-2xl">
          <div className="md:flex">
            <div className="md:shrink-0"></div>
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
      </div>
    </div>
  );
}
