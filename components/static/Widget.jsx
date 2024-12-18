import BackToTopButton from "@/components/widget/BacktoTopWidget";
import WhatsAppWidget from "@/components/widget/WhatsAppWidget";

/**
 * @param {import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLElement>, HTMLElement> & { userMer:object }} props
 */
export default function WidgedPage({ userMer, ...props }) {
  return (
    <section {...props}>
      <WhatsAppWidget userMerta={userMer} />
      <BackToTopButton />
    </section>
  );
}
