import Image from "next/image";

export default function BGLayout() {
  return (
    <>
      <div className="absolute top-0 -z-10 h-[600px] w-full bg-gradient-to-b from-color_custom-500 to-transparent opacity-[25%]" />

      <div className="z-[1] block">
        <div className="pointer-events-none absolute left-[-10vw] top-[8vw] h-[35vw] flex-shrink-0 rotate-[6deg] opacity-10 grayscale">
          <Image
            alt=""
            width="600"
            height="600"
            src="/img/crafty.png"
            className="rounded-full"
          />
        </div>

        <div className="pointer-events-none absolute right-[-10vw] top-[15vw] hidden h-[35vw] flex-shrink-0 rotate-[-6deg] opacity-10 grayscale bg_image_1:block">
          <Image
            alt=""
            width="600"
            height="600"
            src="/img/crafty.png"
            className="rounded-full"
          />
        </div>
      </div>
    </>
  );
}
