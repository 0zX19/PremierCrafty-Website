import { notFound } from "next/navigation";

/**
 * @type {import('next').Metadata}
 */
export const metadata = {
  title: "404: Page Not Found",
};

export default function NotFoundCatchAll() {
  notFound();
}
