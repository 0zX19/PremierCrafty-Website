"use client";

import { products, productsHosting } from "@/lib/list/list_product";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

/**
 * @param {Object} props
 * @param {any[]} [props.items]
 * @param {string} [props.className]
 */
const CardShopShowcase = ({ items, className }) => {
	return items.map((item, id) => {
		const { description, image } = item;

		const alt = image.toLowerCase().replace(" ", "_") + "_image";

		return (
			<div
				key={"product-" + id}
				className={cn(
					"vm:w-[19rem] w-auto place-content-center justify-evenly rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 p-4 shadow-lg transition-all duration-200 hover:shadow-xl md:w-[22rem] lg:w-[19rem] xl:w-[25rem] 2xl:w-[28rem]",
					className,
				)}
			>
				<div className="mx-auto">
					<Image
						src={image}
						alt={alt}
						width={500}
						height={500}
						className="pointer-events-none mx-auto h-auto w-full rounded-lg object-cover"
					/>
				</div>

				<div className="mt-4 flex flex-col gap-1 px-4">
					<h2 className="text-lg font-semibold text-indigo-500" style={{ overflow: "auto" }}>
						{description}
					</h2>
				</div>

				<div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
					<Link href="/contactus">
						<button className="flex w-full cursor-pointer items-center justify-between font-bold text-white">
							<span className="text-base">Add to Cart</span>
						</button>
					</Link>
				</div>
			</div>
		);
	});
};

/**
 * @param {Object} props
 * @param {any[]} [props.items]
 * @param {string} [props.className]
 */
const CardHosting = ({ items, className }) => {
	return items.map((item, id) => {
		const { description, image, prices } = item;

		const alt = image.toLowerCase().replace(" ", "_") + "_image";

		return (
			<div key={"hosting-" + id} className={cn("mt-10 mb-24 flex w-auto items-center justify-center", className)}>
				<article className="w-full max-w-sm overflow-hidden rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 shadow-lg">
					<div className="flex justify-center">
						<Image
							src={image}
							alt={alt}
							width={500}
							height={500}
							className="h-59 w-59 max-w-[350px] object-cover lg:max-w-[360px]"
						/>
					</div>

					<div className="mt-4 flex flex-col gap-1 px-4">
						<h2 className="text-lg font-semibold text-indigo-500" style={{ overflow: "auto" }}>
							{description}
						</h2>

						{prices.map(({ amount, period }, i) => (
							<span key={i} className="text-lg font-semibold text-gray-200 dark:text-gray-200">
								{amount}
								<span className="text-sm font-semibold text-gray-400 dark:text-gray-400">/{period}</span>
							</span>
						))}
					</div>

					<div className="mt-4 border-t border-gray-200 p-4 dark:border-gray-500">
						<Link href="/contactus">
							<button className="flex w-full cursor-pointer items-center justify-between font-bold text-white">
								<span className="text-base">Add to Cart</span>
							</button>
						</Link>
					</div>
				</article>
			</div>
		);
	});
};

export default function Product() {
	return (
		<div className="py-12">
			<h1 className="animate-flip-up animate-normal animate-once animate-ease-in text-center text-3xl font-semibold text-white capitalize lg:text-4xl dark:text-white">
				Our Products
			</h1>

			<div className="mx-auto mt-6 flex justify-center">
				<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
				<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
				<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
			</div>

			<div className="lg:text-1xl animate-flip-up animate-normal animate-once animate-ease-in mx-auto mt-6 max-w-2xl text-center text-2xl font-semibold text-white dark:text-white">
				We guarantee and protect the privacy and security of your data by using the latest and best technology.
			</div>

			<section className="py-10">
				<div className="mx-auto mt-15">
					<div className="flex justify-center">
						<Image
							src="/img/hosting.png"
							alt="Hosting Image"
							width={500}
							height={500}
							className="h-59 w-59 max-w-[350px] object-cover lg:max-w-[500px]"
						/>
					</div>

					<h1 className="mt-4 text-center text-2xl font-semibold text-white capitalize lg:text-3xl dark:text-white">
						Hosting Bot
					</h1>

					<div className="mx-auto mt-6 flex justify-center">
						<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
						<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
						<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
					</div>
				</div>

				<section className="rounded-t-lg pt-10">
					<div className="container mx-auto px-6">
						<div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-4">
							<CardHosting items={productsHosting} className="col-span-2" />
						</div>
					</div>
				</section>
			</section>

			<section className="py-20">
				<div className="mx-auto mt-15 max-w-3xl">
					<div className="my-11 flex justify-center">
						<Image
							src="/img/keranjang2.png"
							alt="Card Image"
							width={412}
							height={412}
							className="h-30 w-30 object-cover"
						/>
					</div>

					<h1 className="text-center text-2xl font-semibold text-white capitalize lg:text-3xl dark:text-white">
						Shop Showcase
					</h1>

					<div className="mx-auto mt-6 flex justify-center">
						<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
						<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
						<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
					</div>
				</div>

				<section className="mt-4 rounded-t-lg">
					<div className="container mx-auto px-6">
						<div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-4">
							<CardShopShowcase items={products} />
						</div>
					</div>
				</section>
			</section>
		</div>
	);
}
