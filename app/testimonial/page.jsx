import Testimonial from "@/components/pages/TestimonialPage";
import { fetchAndProcessMessages } from "@/lib/discord/fetch_and_change_message";

/**
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: "Testimonial",
};

export default async function Page() {
  const processedMessages = await fetchAndProcessMessages("987706095780921444");

  return <Testimonial dataMessage={processedMessages} />;
}
