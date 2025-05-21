"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
} from "@/components/ui/pagination";
import { processContentMentions } from "@/lib/discord/compile_message";
import icons from "@/lib/list/list_icons";
import { cn } from "@/lib/utils";
import Autoplay from "embla-carousel-autoplay";
import { useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import Type from "../Type";
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel";

function Card(data, i) {
	const { title, image, description } = data;

	const altText = title.toLowerCase().replace(" ", "_") + "_image";
	const isEven = i % 2 === 0;

	const iconsRef = useRef(null);
	const inViewRef = useInView(iconsRef, { once: true });

	return (
		<div
			ref={iconsRef}
			key={i}
			className="my-16 flex flex-col justify-center md:grid-cols-12 lg:grid lg:items-center lg:justify-center lg:gap-5"
		>
			<div
				className={cn(
					`col-span-6 ${isEven ? "" : "lg:order-1"}`,
					"transition-transform duration-500 ease-in-out",
					inViewRef ? `visible translate-y-0` : `invisible translate-y-[100px]`,
				)}
			>
				<Image
					alt={altText}
					width={400}
					height={400}
					draggable="false"
					loading="lazy"
					src={image}
					className="pointer-events-auto mx-auto w-auto rounded-xl drop-shadow-lg sm:max-w-[400px] lg:w-full"
				/>
			</div>

			<div
				className={cn(
					"relative col-span-6 mt-7 flex flex-col pt-5 lg:mt-1 lg:pt-0",
					"transition-transform duration-500 ease-in-out",
					inViewRef ? `visible translate-y-0` : `invisible translate-y-[100px]`,
				)}
			>
				<h2 className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-2xl font-semibold text-transparent md:text-3xl lg:text-5xl">
					{title}
				</h2>
				<p className="mt-2 text-xl font-semibold text-white opacity-75">{description}</p>
			</div>
		</div>
	);
}

/**
 * @param {Object} props
 * @param {Record<string, any>[]} [props.processedMessages]
 * @param {Record<string, any>[]} [props.rolesCustomers]
 * @param {Record<string, any>[]} [props.rolesGuest]
 * @param {Record<string, any>} [props.channelTicket]
 */
export default function HomeClient({ processedMessages, rolesCustomers, rolesGuest, channelTicket }) {
	const stats = [rolesCustomers, rolesGuest];
	const urlChannel = `https://discord.com/channels/${channelTicket?.guild_id}/${channelTicket?.id}`;

	/**
	 * @type {[import("@/types/shadcn").CarouselContextProps['api'] | null, React.Dispatch<React.SetStateAction<import("@/types/shadcn").CarouselContextProps['api']>>]}
	 */
	const [api, setApi] = useState(null);
	const [currentPage, setCurrentPage] = useState(1);
	const [totalPages, setTotalPages] = useState(processedMessages.length);
	const [isFocused, setIsFocused] = React.useState(false);

	const visiblePages = 3;

	const handlePageChange = (page) => {
		if (api) api.scrollTo(page);
		setCurrentPage(page);
	};

	const generatePagination = (current, total, visible = 3) => {
		const pages = [];

		const half = Math.floor(visible / 2);

		let start = Math.max(1, current - half);
		let end = Math.min(total, start + visible - 1);

		if (end - start + 1 < visible) {
			start = Math.max(1, end - visible + 1);
		}

		for (let i = start; i <= end; i++) {
			pages.push({ current, page: i });
		}

		return pages;
	};

	useEffect(() => {
		if (!api) return;

		const updatePages = () => {
			setTotalPages(api.scrollSnapList().length);
			setCurrentPage(api.selectedScrollSnap() + 1);
		};

		api.on("select", updatePages);
		updatePages();

		return () => api.off("select", updatePages);
	}, [api]);

	return (
		<div className="relative items-center py-12">
			<div className="wrapper container flex flex-col-reverse gap-5 lg:grid lg:grid-cols-4">
				<div className="animate-fade-right animate-alternate animate-fill-backwards animate-once animate-ease-in-out col-span-2 mt-5 flex flex-col">
					<div className="leading-tighter mb-2 text-3xl font-extrabold tracking-tighter text-white md:text-4xl lg:text-4xl">
						Premier{" "}
						<span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">Crafty </span>
					</div>
					<div className="leading-tighter mb-2 w-max rounded-lg bg-white bg-gradient-to-r from-blue-500 to-teal-400 bg-cover px-3 text-2xl font-extrabold tracking-tighter text-white shadow-lg drop-shadow-lg hover:text-white md:text-4xl dark:bg-white">
						<Type />
					</div>
					<div className="leading-tighter mt-4 mb-4 text-xl tracking-tighter text-gray-300 antialiased">
						<div className="font-semibold text-gray-300">
							Welcome to Premier Crafty. Crafting your needed with heart. Available for building Discord Server, Bots
							Discord, Website Design, etc. More to know about Premier Crafty? Join our discord server, click Link
							below!
						</div>
					</div>
					<div className="flex flex-col justify-start space-y-5 sm:flex-row sm:space-y-0 sm:space-x-4">
						<Link href="https://discord.gg/GYNcxGSQ4B">
							<button className="inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition duration-400 hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
								<Image alt="" width={50} height={50} src="/img/discord.webp" className="mr-2 h-5 w-5" />
								Join Our Server
							</button>
						</Link>
						<Link href="/faq">
							<button className="inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition duration-400 hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
								<Image alt="im" width={50} height={50} src="/img/question.webp" className="mr-2 h-5 w-5" />
								FAQs
							</button>
						</Link>
					</div>
				</div>
				<div className="undrag animation-timing-function animate-fade-left animate-alternate animate-fill-backwards animate-once animate-ease-in-out pointer-events-none col-span-2 mx-auto mt-10 w-full rounded-xl shadow-md drop-shadow-md lg:mt-0">
					<Image
						alt="banner"
						width={500}
						height={500}
						src="/img/banner2.webp"
						className="h-auto w-max rounded-xl shadow-md drop-shadow-md"
					/>
				</div>
			</div>
			<div className="wrapper mx-auto">
				<div className="relative mx-auto mt-20 grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center px-5 py-20 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-0">
					<div className="flex flex-col items-center justify-center">
						<div className="rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-900 p-5 ring-4 ring-blue-500">
							<h1 className="animateHeader mt-2 text-left text-lg font-semibold text-white/90">
								Premier Crafty is a Market Server for your discord server and user needs, we also provide other services
								such as Top Up Diamond Mobile Legend and Premium App, please check the Product Category to see some of
								the services we provide. Some of the provisions that we apply include:
							</h1>
							<div className="mx-auto mt-6 flex justify-center">
								<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
								<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
								<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
							</div>
							<div className="mt-5 list-inside text-left font-semibold text-white">
								<p className="py-2">1. Store open from 9 a.m to 10 p.m (GMT+7)</p>
								<p className="py-2">
									2. Open{" "}
									<Link target="_blank" href={urlChannel}>
										<span className="text-indigo-500">{channelTicket?.name}</span>{" "}
									</Link>
									to ask about product or ordered.
								</p>
								<p className="py-2">
									3. If you Open{" "}
									<Link target="_blank" href={urlChannel}>
										<span className="text-indigo-500">{channelTicket?.name}</span>{" "}
									</Link>
									outside working hours, our staff wil reply in next day or on duty hours.
								</p>
								<p className="py-2">4. Premier Crafty reject all bots for project spamming, scamming, raiding etc</p>
							</div>
						</div>
					</div>
				</div>
			</div>
			<section className="mx-auto my-[10rem] max-w-screen-xl px-4 md:px-8">
				<div className="mx-auto max-w-[56rem] text-center">
					<h3 className="text-4xl font-semibold text-white sm:text-4xl lg:text-4xl">
						CRAFTING YOUR DREAM with{" "}
						<span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
							PREMIER CRAFTY.
							<br />
						</span>
						SOLVING with HEART.
					</h3>
				</div>
				<div className="mt-12">
					<ul className="flex flex-col items-center justify-center gap-6 sm:flex-row">
						{stats.map((item, i) => {
							return (
								<li
									key={i}
									className="bg-custom_color-700 relative w-full transform rounded-lg px-10 py-4 text-center transition duration-400 hover:-translate-y-1 sm:w-auto"
								>
									<h4 className="text-4xl font-semibold text-white">{item.total}</h4>
									<p className="mt-3 font-medium text-white">{item.title}</p>
								</li>
							);
						})}
					</ul>
				</div>
			</section>

			<div className="wrapper mx-10 mb-10 sm:mb-20">
				<div className="content relative mx-auto pt-31 lg:pt-53">{icons.map(Card)}</div>
			</div>

			<div className="wrapper my-auto px-20">
				<h2 className="animate-flip-up animate-normal animate-once animate-ease-in text-center text-3xl font-semibold text-white capitalize shadow-black lg:text-4xl dark:text-white">
					Testimonials
				</h2>

				<div className="mx-auto mt-6 mb-2 flex justify-center pb-20">
					<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
					<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
					<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
				</div>

				<Carousel plugins={[Autoplay({ delay: 10000, active: isFocused })]} setApi={setApi} className="my-auto">
					<div className="bg-custom_color relative z-10 rounded-xl bg-gradient-to-br from-neutral-800 to-gray-900 p-5 px-8 ring-4 ring-blue-500">
						<CarouselContent className="-ml-2 md:-ml-4">
							{processedMessages.map((item, index) => {
								return (
									<CarouselItem
										key={index}
										className="pl-2 md:pl-4"
										onMouseEnter={() => setIsFocused(false)}
										onMouseLeave={() => setIsFocused(true)}
									>
										<div className="group hover:ring-custom_color-400 relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-700 p-6 shadow-lg transition-transform duration-300 hover:shadow-2xl">
											{/* Upper Section */}
											<div className="flex items-center justify-between">
												<svg
													className="text-custom_color-400 group-hover:text-custom_color-500 h-9 w-9 opacity-70"
													viewBox="0 0 35 35"
													fill="none"
													xmlns="http://www.w3.org/2000/svg"
												>
													<path
														d="M9.47895 14.5833C9.15374 14.5833 8.84166 14.6329 8.53103 14.6781C8.63166 14.3398 8.7352 13.9956 8.90145 13.6865C9.0677 13.2373 9.32728 12.8479 9.58541 12.4556C9.80124 12.0312 10.1819 11.7439 10.4619 11.3808C10.755 11.0279 11.1546 10.7931 11.471 10.5C11.7817 10.1937 12.1885 10.0406 12.5123 9.82478C12.8506 9.63082 13.1452 9.41645 13.4602 9.31437L14.2462 8.99062L14.9375 8.70332L14.2302 5.87708L13.3596 6.08707C13.081 6.15707 12.7412 6.23874 12.3548 6.33645C11.9596 6.40937 11.5381 6.60916 11.0685 6.79145C10.6048 6.99853 10.0681 7.13853 9.56937 7.47103C9.0677 7.78895 8.48874 8.05437 7.97833 8.4802C7.48395 8.91916 6.88749 9.29978 6.44708 9.85833C5.96583 10.3804 5.49041 10.9287 5.12145 11.5529C4.69416 12.1479 4.40395 12.8012 4.0977 13.4473C3.82062 14.0933 3.59749 14.754 3.4152 15.3956C3.06958 16.6819 2.91499 17.904 2.8552 18.9496C2.80562 19.9967 2.83478 20.8673 2.89603 21.4973C2.91791 21.7948 2.95874 22.0835 2.98791 22.2833L3.02437 22.5283L3.06228 22.5196C3.32167 23.7312 3.91877 24.8446 4.78452 25.7311C5.65028 26.6175 6.7493 27.2408 7.95447 27.5287C9.15963 27.8166 10.4217 27.7575 11.5946 27.3581C12.7676 26.9587 13.8035 26.2354 14.5825 25.2719C15.3616 24.3083 15.8519 23.1439 15.9969 21.9133C16.1418 20.6828 15.9353 19.4363 15.4014 18.3181C14.8675 17.2 14.028 16.2558 12.9799 15.5949C11.9318 14.934 10.718 14.5832 9.47895 14.5833ZM25.5206 14.5833C25.1954 14.5833 24.8833 14.6329 24.5727 14.6781C24.6733 14.3398 24.7769 13.9956 24.9431 13.6865C25.1094 13.2373 25.369 12.8479 25.6271 12.4556C25.8429 12.0312 26.2235 11.7439 26.5035 11.3808C26.7967 11.0279 27.1962 10.7931 27.5127 10.5C27.8233 10.1937 28.2302 10.0406 28.554 9.82478C28.8923 9.63082 29.1869 9.41645 29.5019 9.31437L30.2879 8.99062L30.9792 8.70332L30.2719 5.87708L29.4012 6.08707C29.1227 6.15707 28.7829 6.23874 28.3965 6.33645C28.0012 6.40937 27.5798 6.60916 27.1102 6.79145C26.6479 6.99999 26.1098 7.13853 25.611 7.47249C25.1094 7.79041 24.5304 8.05582 24.02 8.48166C23.5256 8.92062 22.9292 9.30124 22.4887 9.85833C22.0075 10.3804 21.5321 10.9287 21.1631 11.5529C20.7358 12.1479 20.4456 12.8012 20.1394 13.4473C19.8623 14.0933 19.6392 14.754 19.4569 15.3956C19.1112 16.6819 18.9567 17.904 18.8969 18.9496C18.8473 19.9967 18.8765 20.8673 18.9377 21.4973C18.9596 21.7948 19.0004 22.0835 19.0296 22.2833L19.066 22.5283L19.104 22.5196C19.3633 23.7312 19.9604 24.8446 20.8262 25.7311C21.6919 26.6175 22.791 27.2408 23.9961 27.5287C25.2013 27.8166 26.4634 27.7575 27.6363 27.3581C28.8093 26.9587 29.8452 26.2354 30.6242 25.2719C31.4033 24.3083 31.8936 23.1439 32.0385 21.9133C32.1834 20.6828 31.977 19.4363 31.4431 18.3181C30.9092 17.2 30.0697 16.2558 29.0216 15.5949C27.9735 14.934 26.7597 14.5832 25.5206 14.5833Z"
														fill="currentColor"
													/>
												</svg>
												<span className="bg-custom_color-600/20 group-hover:bg-custom_color-700/40 rounded-full px-3 py-1 text-sm font-semibold text-white">
													{"Customer"}
												</span>
											</div>

											{/* Quote Content */}
											<blockquote className="mt-4">
												<p className="text-lg font-medium text-white italic">
													{'"'} {processContentMentions(item.content)} {'"'}
												</p>
											</blockquote>

											{/* Author Information */}
											<div className="mt-6 flex items-center">
												<Image
													alt="Author Avatar"
													src={item.author.avatar}
													width={64}
													height={64}
													unoptimized
													priority
													className="ring-custom_color-400 h-16 w-16 rounded-full ring-4"
												/>
												<div className="ml-4">
													<h4 className="text-custom_color-400 group-hover:text-custom_color-500 truncate text-lg font-semibold">
														{item.author.name}
													</h4>
													<span className="text-sm text-white/80">{item.title}</span>
												</div>
											</div>

											{/* Gradient Decoration */}
											<div className="absolute inset-0 -z-10 opacity-0 blur-xl group-hover:opacity-30">
												<div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-gradient-to-r from-blue-500 via-teal-400 to-green-300"></div>
												<div className="absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-orange-300"></div>
											</div>
										</div>
									</CarouselItem>
								);
							})}
						</CarouselContent>
					</div>
				</Carousel>
				<div className="wrapper">
					<div className="mx-auto">
						<div className="flex justify-center pt-10">
							<Pagination className="cursor-pointer select-none">
								<PaginationContent onMouseEnter={() => setIsFocused(false)} onMouseLeave={() => setIsFocused(true)}>
									<PaginationItem className="focus:bg-custom_color-900 mr-2 bg-transparent">
										<PaginationLink
											aria-label="Go to next page"
											onClick={() => {
												if (currentPage > 1) {
													handlePageChange(currentPage - 1);
												}
											}}
											className={cn("hover:bg-custom_color-900 border-none text-white hover:text-white")}
										>
											<ChevronLeft size={28} className="h-4 w-4" />
										</PaginationLink>
									</PaginationItem>

									{currentPage >= visiblePages && (
										<PaginationItem>
											<PaginationEllipsis className="text-gray-400" />
										</PaginationItem>
									)}

									{generatePagination(currentPage, totalPages).map((item, index) => {
										const current = item.current;
										const page = item.page;

										const isActive = current === page;

										return (
											<PaginationItem key={index}>
												<PaginationLink
													key={index}
													onClick={() => typeof item.page === "number" && handlePageChange(item.page)}
													isActive={isActive}
													className={cn(
														"hover:bg-custom_color-900 border-none text-white hover:text-white",
														isActive ? "bg-custom_color-900" : "",
													)}
												>
													{item.page}
												</PaginationLink>
											</PaginationItem>
										);
									})}

									{currentPage <= totalPages - 2 && (
										<PaginationItem>
											<PaginationEllipsis className="text-gray-400" />
										</PaginationItem>
									)}

									{/* Tombol Next */}
									<PaginationItem className="focus:bg-custom_color-900 ml-2 bg-transparent">
										<PaginationLink
											aria-label="Go to next page"
											onClick={() => {
												if (currentPage < totalPages) {
													handlePageChange(currentPage + 1);
												}
											}}
											className={cn("hover:bg-custom_color-900 border-none text-white hover:text-white")}
										>
											<ChevronRight size={28} className="focus:bg-custom_color-900 h-4 w-4" />
										</PaginationLink>
									</PaginationItem>
								</PaginationContent>
							</Pagination>
						</div>
					</div>
				</div>
			</div>

			<section className="mt-[17rem] mb-[22rem]">
				<h2 className="animate-flip-up animate-normal animate-once animate-ease-in text-center text-3xl font-semibold text-white capitalize shadow-black lg:text-4xl dark:text-white">
					Frequently Asked{" "}
					<span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">Questions</span>
				</h2>

				<div className="mx-auto mt-6 mb-2 flex justify-center pb-20">
					<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
					<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
					<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
				</div>

				<div className="relative container mx-auto grid max-w-screen-xl grid-flow-row grid-cols-1 flex-col items-center py-20 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
					<section className="w-full rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 ring-4 ring-blue-500">
						<div className="container mx-auto flex flex-col justify-center px-4 py-8 md:p-8">
							<h4 className="mt-4 mb-8 text-xl font-bold text-white">
								FAQs{" "}
								<span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent">
									Source Code
								</span>
							</h4>

							<div className="space-y-4">
								<Accordion type="single" collapsible={true} className="w-full">
									<AccordionItem value="item-1">
										<AccordionTrigger>
											<span className="text-white">What is Source Code?</span>
										</AccordionTrigger>
										<AccordionContent>
											<p className="text-white/70">
												Source Code is a pure code that has been made in such a way and its logic by the{" "}
												<span className="text-purple-600 hover:underline dark:text-purple-500">Premier Crafty</span> and{" "}
												<span className="text-purple-600 hover:underline dark:text-purple-500">Dev Raiden</span> team.
											</p>
										</AccordionContent>
									</AccordionItem>
									<AccordionItem value="item-2">
										<AccordionTrigger>
											<span className="text-white">Can I get a source code?</span>
										</AccordionTrigger>
										<AccordionContent>
											<p className="text-white/70">
												Of course you can, you can request to get a source code if you buy a discord bot product that we
												sell. And also you must obey the applicable regulations if you want to get a source code.
											</p>
										</AccordionContent>
									</AccordionItem>
									<AccordionItem value="item-3">
										<AccordionTrigger>
											<span className="text-white">Are there additional costs if you take the source code?</span>
										</AccordionTrigger>
										<AccordionContent>
											<p className="text-white/70">
												There, you can ask further questions on the ticket that you will make later.
											</p>
										</AccordionContent>
									</AccordionItem>
								</Accordion>
							</div>
						</div>
					</section>
				</div>
			</section>

			<section className="mx-5 pb-20">
				<div className="relative mx-auto my-15 flex h-auto w-full max-w-screen-xl flex-row items-center justify-start rounded-lg bg-gradient-to-br from-neutral-900 to-neutral-900 p-1 shadow-md ring-4 shadow-black ring-blue-500 lg:my-40 lg:h-56 lg:px-30">
					<div className="flex w-full flex-col items-center justify-center py-5 text-center lg:mx-4 lg:w-auto lg:flex-none lg:p-7 lg:py-16 lg:text-left">
						<iframe
							src="https://discord.com/widget?id=921023335356313600&theme=dark"
							width="400"
							height="500"
							allowtransparency="true"
							sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
							className="mb-5 rounded-xl shadow-xl shadow-black lg:hidden"
						/>
						<div className="line-clamp-5 text-3xl font-semibold text-white lg:text-2xl">
							Join Our Discord and get informations about Our Products.
						</div>
						<p className="text-md line-clamp-5 font-medium text-gray-500">
							Craft Your Creativity, Cheap, Choosen, Accurately
						</p>
						<div className="mt-5 flex flex-col justify-start space-y-5 sm:flex-row sm:space-y-0 sm:space-x-4">
							<Link target="_blank" href="https://discord.gg/GYNcxGSQ4B">
								<button className="inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition duration-400 hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
									<Image alt="" width={50} height={50} src="/img/discord.png" className="mr-2 h-5 w-5" />
									Start Joining Our Discord
								</button>
							</Link>
							<Link href="/faq">
								<button className="inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition duration-400 hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
									<Image alt="" width={50} height={50} src="/img/question.webp" className="mr-2 h-5 w-5" />
									FAQs
								</button>
							</Link>
							<Link href="/contactus">
								<button className="inline-flex transform items-center justify-center rounded-lg border bg-indigo-50 px-6 py-3.5 font-semibold text-indigo-500 shadow-md transition duration-400 hover:-translate-y-1 hover:bg-indigo-100 focus:shadow-none active:bg-indigo-300">
									🗯️ Contact Us
								</button>
							</Link>
						</div>
					</div>
					<iframe
						src="https://discord.com/widget?id=921023335356313600&theme=dark"
						width="350"
						height="500"
						allowtransparency="true"
						sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
						className="perspective-right pointer-events-auto mx-auto hidden w-auto rounded-xl shadow-xl ring-4 shadow-blue-500 ring-blue-300 md:max-w-[500px] lg:block lg:w-full"
					/>
				</div>
			</section>
		</div>
	);
}
