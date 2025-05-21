"use client";

import SocialMedia from "@/lib/list_footer/list_social_media";
import { cn } from "@/lib/utils";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert } from "@mui/material";
import Tippy from "@tippyjs/react";
import { CheckIcon, XIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "../ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

const formSchema = z.object({
	first_name: z.string().min(2, "First name is required").max(50),
	last_name: z.string().min(2, "Last name is required").max(50),
	discord_username: z.string().min(2, "Discord username is required"),
	discord_id: z.string().min(8, "Invalid Discord ID"),
	message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function PageContactUs() {
	const form = useForm({
		resolver: zodResolver(formSchema),
		defaultValues: { first_name: "", last_name: "", discord_username: "", discord_id: "", message: "" },
	});

	const defaultMessageState = { icon: undefined, severity: "unknown", message: "", available: false };

	const DEFAULT_TIMEOUT = 5000;

	const [captchaAlert, setCaptchaAlert] = useState(false);
	const [messageState, setMessageState] = useState({
		icon: undefined,
		severity: "unknown",
		message: "",
		available: false,
	});
	const [isLoading, setIsLoading] = useState(false);

	/**
	 * @type {React.RefObject<HCaptcha | null>}
	 */
	const captchaRef = useRef(null);

	const resetFormAndCaptcha = () => {
		form.reset();
		setCaptchaAlert(false);

		if (captchaRef) captchaRef.current.resetCaptcha();
	};

	const updateMessageState = ({ icon, severity, message, available = false }) => {
		setMessageState({ icon, severity, message, available });
	};

	/**
	 *
	 * @param {z.infer<typeof formSchema>} data
	 */
	const onSubmit = async (data) => {
		setIsLoading(true);
		setCaptchaAlert(false);

		await new Promise((resolve) => setTimeout(resolve, 200));

		const captchaToken = captchaRef.current?.getResponse();

		if (!captchaToken) {
			setCaptchaAlert(true);
			setIsLoading(false);
			return;
		}

		const { first_name, last_name, discord_username, discord_id, message } = data;
		const fullName = `${first_name} ${last_name}`;

		const userProfile = {
			name: fullName,
			avatar:
				"https://media.discordapp.net/attachments/922681442885054565/1208951265720274984/cattyyy.png?ex=6600d61a&is=65ee611a&hm=181483f56c2528c0725d93290c6edbd680f714e48dfeeb7ab466d64ca9553503&=&format=webp&quality=lossless&width=314&height=314",
		};

		const embedFields = [
			{ name: "Full Name", value: fullName, inline: false },
			{ name: "Discord Username", value: discord_username, inline: true },
			{ name: "Discord ID", value: discord_id, inline: true },
			{ name: "Message", value: message, inline: false },
		];

		const webhookPayload = {
			username: "Cathy Notification",
			avatar_url: userProfile.avatar,
			content: "`Ping!🚨`",
			embeds: [
				{
					title: "🚨 Hey ada pesan masuk",
					color: 2094335,
					author: { name: userProfile.name, icon_url: userProfile.avatar },
					fields: embedFields,
				},
			],
		};

		try {
			const response = await fetch(`/api/send-to-webhook`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ "-body-webhook-": JSON.stringify(webhookPayload), "-h-token-": captchaToken }),
			});

			if (response.ok) {
				updateMessageState({
					icon: <CheckIcon fontSize="inherit" />,
					severity: "success",
					message: "📨 Your message has been sent!",
					available: true,
				});
				resetFormAndCaptcha();
			} else {
				updateMessageState({
					icon: <XIcon fontSize="inherit" />,
					severity: "error",
					message: "📥 Message not sent",
					available: true,
				});
			}
		} catch (error) {
			updateMessageState({
				icon: <XIcon fontSize="inherit" />,
				severity: "error",
				message: "Internal Error",
				available: true,
			});
		} finally {
			setIsLoading(false);

			setTimeout(() => {
				updateMessageState(defaultMessageState);
			}, DEFAULT_TIMEOUT);
		}
	};

	return (
		<div className="py-12">
			<div className="flex w-full flex-col pb-20 text-center">
				<h1 className="animate-flip-up animate-once animate-ease-in text-center text-3xl font-semibold text-white capitalize lg:text-4xl dark:text-white">
					Contact Us
				</h1>

				<div className="mx-auto mt-6 flex justify-center">
					<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
					<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
					<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
				</div>

				<p className="animate-flip-up animate-once animate-ease-in mx-auto pt-4 text-base leading-relaxed text-white lg:w-2/3">
					Fill up the form below to send us a message.
				</p>
			</div>

			<div className="relative mx-auto mb-[7rem] grid grid-flow-row grid-cols-1 flex-col items-center py-6 sm:grid-flow-col sm:grid-cols-1 sm:py-5 md:grid-rows-1 md:flex-row md:px-5">
				<div className="relative container mx-auto flex flex-col-reverse gap-5 px-5 py-6 lg:grid lg:grid-cols-2">
					<div className="undrag animation-timing-function animate-fade-left animate-alternate animate-fill-backwards animate-once animate-ease-in-out mx-auto w-full rounded-xl">
						<div className="flex w-full items-center">
							<div className="mx-auto mb-10 w-full max-w-xl">
								<div className="rounded-md bg-white py-1 text-white shadow-sm">
									<div className="m-5 lg:m-7">
										<Form {...form}>
											<form onSubmit={form.handleSubmit(onSubmit)}>
												<div className="mb-6 grid w-full gap-5">
													<div className="grid w-full grid-rows-1 gap-5 md:grid-cols-2">
														<div className="w-full">
															<FormField
																control={form.control}
																name="first_name"
																render={({ field }) => (
																	<FormItem>
																		<FormLabel
																			htmlFor={field.name}
																			className={cn(
																				"mb-2 block text-sm text-black",
																				"after:text-custom_color-400 after:content-['*']",
																			)}
																		>
																			First Name
																		</FormLabel>
																		<FormControl>
																			<Input
																				id={field.name}
																				placeholder="e.g., Andri"
																				className="w-full rounded-lg border-2 border-blue-300 p-2 px-3 py-2 text-black focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:border-blue-300 dark:bg-white"
																				{...field}
																			/>
																		</FormControl>
																		<FormMessage />
																	</FormItem>
																)}
															/>
														</div>

														<div className="w-full">
															<FormField
																control={form.control}
																name="last_name"
																render={({ field }) => (
																	<FormItem>
																		<FormLabel
																			htmlFor={field.name}
																			className="after:text-custom_color-400 mb-2 block text-sm text-black after:content-['*']"
																		>
																			Last Name
																		</FormLabel>
																		<FormControl>
																			<Input
																				id={field.name}
																				{...field}
																				placeholder="Hermawan"
																				className="w-full rounded-lg border-2 border-blue-300 p-2 px-3 py-2 text-black focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:border-blue-300 dark:bg-white"
																			/>
																		</FormControl>
																		<FormMessage />
																	</FormItem>
																)}
															/>
														</div>

														<div className="w-full">
															<FormField
																control={form.control}
																name="discord_id"
																render={({ field }) => (
																	<FormItem>
																		<FormLabel
																			htmlFor={field.name}
																			className="after:text-custom_color-400 mb-2 block text-sm text-black after:content-['*']"
																		>
																			Discord ID
																		</FormLabel>
																		<FormControl>
																			<Input
																				{...field}
																				id={field.name}
																				placeholder="Example: 795708124442918913"
																				className="w-full rounded-lg border-2 border-blue-300 p-2 px-3 py-2 text-black focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:border-blue-300 dark:bg-white"
																			/>
																		</FormControl>
																		<FormMessage />
																	</FormItem>
																)}
															/>
														</div>
														<div className="w-full">
															<FormField
																control={form.control}
																name="discord_username"
																render={({ field }) => (
																	<FormItem>
																		<FormLabel
																			htmlFor={field.name}
																			className="after:text-custom_color-400 mb-2 block text-sm text-black after:content-['*']"
																		>
																			Discord Username
																		</FormLabel>
																		<FormControl>
																			<Input
																				id={field.name}
																				{...field}
																				placeholder="andrihermawan"
																				className="w-full rounded-lg border-2 border-blue-300 p-2 px-3 py-2 text-black focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:border-blue-300 dark:bg-white"
																			/>
																		</FormControl>
																		<FormMessage />
																	</FormItem>
																)}
															/>
														</div>
													</div>
													<div className="w-full grid-rows-1 gap-5">
														<FormField
															control={form.control}
															name="message"
															render={({ field }) => (
																<FormItem>
																	<FormLabel
																		htmlFor={field.name}
																		className="after:text-custom_color-400 mb-2 block text-sm text-black after:content-['*']"
																	>
																		Message
																	</FormLabel>
																	<FormControl>
																		<Textarea
																			id={field.name}
																			rows="5"
																			{...field}
																			placeholder="Type here..."
																			className="w-full rounded-lg border-2 border-blue-300 bg-white p-2 px-3 py-2 text-black focus:border-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:border-blue-300 dark:bg-white"
																		/>
																	</FormControl>
																	<FormMessage />
																</FormItem>
															)}
														/>
													</div>
												</div>

												<div className="flex justify-center">
													<HCaptcha
														custom
														loadAsync
														reCaptchaCompat
														sitekey={process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY}
														ref={captchaRef}
														onOpen={() => {
															setCaptchaAlert(false);
														}}
														onError={(error) => {
															setCaptchaAlert(true);
														}}
														onClose={() => {
															if (captchaRef.current?.getResponse()) {
																setCaptchaAlert(false);
															} else {
																setCaptchaAlert(true);
															}
														}}
														onVerify={(token) => {
															setCaptchaAlert(false);
															return token;
														}}
														size="normal"
													/>
												</div>

												<div className={cn("animate-shake flex justify-center pt-2 duration-200")}>
													{captchaAlert && (
														<Alert icon={<XIcon />} className={`h-[3rem] w-auto sm:w-[19rem]`} severity="error">
															<span>Please complete the captcha</span>
														</Alert>
													)}
													{messageState.available && (
														<Alert
															icon={messageState.icon}
															severity={messageState.severity}
															className={`h-[3rem] w-auto sm:w-[19rem]`}
														>
															<span>{messageState.message}</span>
														</Alert>
													)}
												</div>

												<div className="flex justify-end">
													<div className="my-10 flex justify-end">
														<Button
															type="submit"
															disabled={isLoading}
															className={cn(
																"inline-flex items-center gap-2 rounded-lg border bg-indigo-50 px-10 py-3.5 font-semibold text-indigo-500 shadow-md transition hover:-translate-y-1 hover:bg-indigo-100 focus:ring-2 focus:ring-indigo-500 active:bg-indigo-300",
																isLoading && "cursor-not-allowed opacity-50 hover:translate-y-0 hover:bg-indigo-50",
															)}
														>
															{isLoading ? (
																<>
																	<svg
																		className="h-6 w-6 animate-spin text-indigo-500"
																		xmlns="http://www.w3.org/2000/svg"
																		fill="none"
																		viewBox="0 0 24 24"
																		stroke="currentColor"
																	>
																		<circle
																			className="opacity-25"
																			cx="12"
																			cy="12"
																			r="10"
																			stroke="currentColor"
																			strokeWidth="4"
																		></circle>
																		<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
																	</svg>
																	Processing...
																</>
															) : (
																<>
																	Send Message
																	<svg
																		xmlns="http://www.w3.org/2000/svg"
																		fill="none"
																		viewBox="0 0 24 24"
																		strokeWidth={1.5}
																		stroke="currentColor"
																		className="h-6 w-6 font-semibold"
																	>
																		<path
																			strokeLinecap="round"
																			strokeLinejoin="round"
																			d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
																		/>
																	</svg>
																</>
															)}
														</Button>
													</div>
												</div>
											</form>
										</Form>
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="animate-fade-right animate-alternate animate-fill-backwards animate-once animate-ease-in-out flex flex-col">
						<h1 className="animate-flip-up animate-normal animate-once animate-ease-in text-center text-3xl font-semibold text-white lg:text-4xl dark:text-white">
							How can we assist you?
						</h1>

						<div className="mx-auto mt-6 flex justify-center">
							<span className="inline-block h-1 w-40 rounded-full bg-blue-500" />
							<span className="mx-1 inline-block h-1 w-3 rounded-full bg-blue-500" />
							<span className="inline-block h-1 w-1 rounded-full bg-blue-500" />
						</div>

						<div className="mt-8 w-full p-2 pt-8 text-center">
							<div className="mb-10 flex items-center justify-center gap-20 md:mb-0">
								{SocialMedia.map(({ content, image, link }, i) => {
									return (
										<div key={i} className="flex justify-center">
											<Link href={link} passHref>
												<Tippy content={content} animation="shift-away" arrow={true}>
													<Image
														alt={content}
														width={500}
														height={500}
														src={image}
														className="fa-lg h-10 w-10 cursor-pointer text-white transition-transform duration-200 hover:scale-105"
													/>
												</Tippy>
											</Link>
										</div>
									);
								})}
							</div>
						</div>
					</div>
				</div>
			</div>

			<script src="https://web3forms.com/client/script.js" async defer />
		</div>
	);
}
