import BotCathy from "@/components/pages/BotCathyPage";

/**
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: "Cathy",
  description:
    "Cathy is a multipurpose discord bot using English, helpful for your server events and daily activities",
};

export default function Page() {
  return <BotCathy />;
}
