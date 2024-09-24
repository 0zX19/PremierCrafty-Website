import Image from "next/image";

export default function Privacy() {
  return (
    <div className="mb-[16rem] mt-[8rem]">
      <div className="my-10 w-full">
        <div className="w-full justify-center md:flex">
          <Image
            alt=""
            height={600}
            width={600}
            src="/img/Terms of Services.png"
            className="pointer-events-none"
          />
        </div>
      </div>
      <article className="mx-auto my-10 max-w-md rounded-xl bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 shadow-lg shadow-blue-500 md:max-w-2xl">
        <div className="p-8">
          <ul className="list-decimal space-y-4 text-left font-bold text-white">
            <li>
              By ordering in our shop, you agree that you have read, understood,
              and accepted these terms.
            </li>
            <li>
              You are strictly prohibited from using our bot or any features
              against Discord’s ToS or for illegal purposes.
            </li>
            <li>
              We refuse to work on Discord bot projects that harm other parties,
              such as spamming, scamming, and other malicious activities.
            </li>
            <li>
              All source code that we sell is entirely created by Premier
              Crafty&apos;s team and is licensed.
            </li>
            <li>
              We are not responsible for errors or bugs if the customer modifies
              the agreed-upon code.
            </li>
            <li>All source code sold is not for resale.</li>
            <li>
              We will take strict action against users who violate these terms
              of service.
            </li>
          </ul>
        </div>
      </article>
    </div>
  );
}
