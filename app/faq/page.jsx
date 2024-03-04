export default function FAQs() {
  return (
    <section className="my-[10rem] w-auto rounded-lg bg-gradient-to-br from-neutral-900/90 to-neutral-900/50 ring-2 ring-blue-500">
      <div className="container mx-auto flex flex-col justify-center px-4 py-8 md:p-8">
        <h2 className="text-2xl font-semibold text-white sm:text-4xl">
          Frequently Asked{" "}
          <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
            Questions
          </span>
        </h2>
        <p className="mb-8 mt-4 text-gray-400 dark:text-gray-400">
          FAQs Source Code
        </p>

        <div className="space-y-4">
          <details className="w-full rounded-lg border">
            <summary className="focus-visible:ri px-4 py-6 font-semibold text-white focus:outline-none">
              What is Source Code?
            </summary>
            <p className="-mt-4 ml-4 px-4 py-6 pt-0 font-semibold text-gray-400 dark:text-gray-400">
              Source Code is a pure code that has been made in such a way and
              its logic by the{" "}
              <a className="text-purple-600 hover:underline dark:text-purple-500">
                Premier Crafty
              </a>{" "}
              and{" "}
              <a className="text-purple-600 hover:underline dark:text-purple-500">
                Dev Raiden
              </a>{" "}
              team.
            </p>
          </details>
          <details className="w-full rounded-lg border">
            <summary className="focus-visible:ri px-4 py-6 font-semibold text-white focus:outline-none">
              Can I get a source code?
            </summary>
            <p className="-mt-4 ml-4 px-4 py-6 pt-0 font-semibold text-gray-400 dark:text-gray-400">
              Of course you can, you can request to get a source code if you buy
              a discord bot product that we sell. And also you must obey the
              applicable regulations if you want to get a source code.
            </p>
          </details>
          <details className="w-full rounded-lg border">
            <summary className="focus-visible:ri px-4 py-6 font-semibold text-white focus:outline-none">
              Are there additional costs if you take the source code?
            </summary>
            <p className="-mt-4 ml-4 px-4 py-6 pt-0 font-semibold text-gray-400 dark:text-gray-400">
              There, you can ask further questions on the ticket that you will
              make later.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
