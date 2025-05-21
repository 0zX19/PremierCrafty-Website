import Image from "next/image";

export default function BGLayout() {
	return (
		<>
			<div className="from-custom_color-500 absolute top-0 -z-10 h-[700px] w-full bg-gradient-to-b to-transparent opacity-[25%]" />

			<div className="pointer-events-none fixed top-[8vw] left-[-10vw] -z-10 h-[35vw] flex-shrink-0 rotate-[6deg] opacity-20 grayscale">
				<Image alt="banner" width="512" height="512" src="/img/crafty.webp" className="rounded-full" />
			</div>

			<div className="bg_image_1:inline-block pointer-events-none fixed top-[15vw] right-[-10vw] -z-10 hidden h-[35vw] flex-shrink-0 rotate-[-6deg] opacity-20 grayscale">
				<Image alt="banner" width="512" height="512" src="/img/crafty.webp" className="rounded-full" />
			</div>
		</>
	);
}
