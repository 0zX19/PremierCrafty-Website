"use client";

import BGLayout from "@/components/cosmetic/Bglayout";
import Analystics from "@/components/static/Analystic";
import FooterClient from "@/components/static/Footer";
import Navbar from "@/components/static/Navbar";
import WidgedPage from "@/components/static/Widget";
import { cn } from "@/lib/utils";
import { useState } from "react";

/**
 * @param {object} param
 * @param {React.JSX.Element} [param.children]
 * @param {object} param.footer
 * @param {object} param.userMer
 * @returns {React.JSX.Element}
 */
export default function LayoutClientServer({ footer, userMer, children }) {
	const [newsBanner, setNewsBanner] = useState(false);

	return (
		<main className="border-custom_color-800 relative z-50 w-full overflow-hidden border-t-2 bg-[#0f0f0f] sm:z-50 md:z-50 lg:z-50">
			<BGLayout />
			<Navbar onChange={setNewsBanner} />
			<section
				className={cn(
					"z-20 mx-auto w-full scroll-smooth transition-all duration-200",
					newsBanner ? "mt-[10rem]" : "mt-[4.6rem]",
				)}
			>
				{children}
			</section>
			<FooterClient userBot={footer.userBots} userCreateBy={footer.userCreators} />
			<WidgedPage userMer={userMer} />
			{process.env.NODE_ENV === "development" && <Analystics />}
		</main>
	);
}
