import { fetchUserData } from "@/lib/discord/member";
import { OfficialBots } from "@/lib/list/list_officialbots";
import { Ourbots } from "@/lib/list/list_ourbot";
import Image from "next/image";
import Link from "next/link";

/**
 * @type {import('next').Metadata}
 */
export const metadata = { title: "Our Bots" };

async function getData() {
	const dataBots = [...Ourbots, ...OfficialBots];

	const bots = await fetchUserData(
		dataBots.map((x) => x.id),
		true,
	).then((members) => {
		return members.map((member) => {
			const data = dataBots.find((data) => data.id === member.user.id);
			return { ...member.user, ...data };
		});
	});

	const particularBots = bots.filter((bot) => Ourbots.some((x) => x.id === bot.id));

	const officialBots = bots.filter((bot) => OfficialBots.some((x) => x.id === bot.id));

	return { particularBots, officialBots };
}

export default async function Ourbot() {
	const { officialBots, particularBots } = await getData();

	const Card = ({ items }) => {
		return items.map((item, index) => {
			const { name, description, avatar: image, invite: link } = item;
			const alt = name.toLowerCase().replace(" ", "_") + "_image";

			return (
				<div
					key={index}
					className="group hover:ring-custom_color-400 flex flex-col items-center rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-800 p-8 shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl hover:ring-4"
				>
					{/* Gradient Highlight */}
					<div className="absolute inset-0 -z-10 opacity-0 blur-xl group-hover:opacity-30">
						<div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-gradient-to-r from-blue-500 via-teal-400 to-green-300"></div>
						<div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-orange-300"></div>
					</div>

					<Link href={link} target="_blank" rel="noreferrer" className="relative max-w-[33rem]">
						<Image
							height={1000}
							width={1000}
							className="pointer-events-none h-80 w-80 rounded-md object-cover"
							src={image}
							unoptimized
							priority
							alt={alt}
						/>
					</Link>

					<h1 className="my-5 mt-5 text-2xl font-semibold text-white capitalize group-hover:text-white dark:text-white">
						{name}
					</h1>

					<div
						className="text-md overflow-small pointer-events-none h-24 text-center font-normal text-white/90"
						style={{ overflow: "auto" }}
					>
						{description}
					</div>

					<Link target="_blank" rel="norefferer" href={link}>
						<div className="mt-10 flex gap-4">
							<button className="hover:bg-bg-custom_color-500 bg-custom_color-700 inline-flex transform place-items-end rounded-lg px-10 py-3.5 font-semibold text-white shadow-md transition duration-400 hover:-translate-y-1 focus:shadow-none">
								Invite Our Bots
							</button>
						</div>
					</Link>
				</div>
			);
		});
	};

	return (
		<div className="py-12">
			<h1 className="animate-flip-up animate-normal animate-once animate-ease-in text-center text-4xl font-semibold text-white capitalize dark:text-white">
				Our Bots
			</h1>

			<div className="mx-auto mt-6 flex justify-center">
				<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
				<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
				<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
			</div>

			<p className="lg:text-1xl animate-flip-up animate-normal animate-once animate-ease-in mx-auto mt-6 mb-[6rem] max-w-2xl text-center text-3xl font-semibold text-white dark:text-white">
				This is our developer bot
			</p>

			<div className="py-5" />

			{/* OFFICIAL SECTION */}
			<section className="rounded-t-lg">
				<h3 className="text-center text-3xl font-semibold text-white sm:text-4xl">OFFICIAL BOTS</h3>

				<div className="mx-auto mt-6 flex justify-center">
					<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
					<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
					<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
				</div>

				<div className="container mx-auto px-6 py-10">
					<div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
						<Card items={officialBots} />
					</div>
				</div>
			</section>

			<div className="py-20 pt-20" />

			{/* PARTICULAR SECTION */}
			<section className="rounded-t-lg">
				<h3 className="text-center text-3xl font-semibold text-white sm:text-4xl">PARTICULAR BOTS</h3>

				<div className="mx-auto mt-6 flex justify-center">
					<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
					<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
					<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
				</div>

				<div className="container mx-auto px-6 py-10">
					<div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 xl:mt-16 xl:grid-cols-3">
						<Card items={particularBots} />
					</div>
				</div>
			</section>
		</div>
	);
}
