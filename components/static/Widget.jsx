import BackToTopButton from "@/components/widget/BacktoTopWidget";
import WhatsAppWidget from "@/components/widget/WhatsAppWidget";

/**
 * @param {import("react").DetailedHTMLProps<import("react").HTMLAttributes<HTMLElement>, HTMLElement>} props
 */
export default function WidgedPage(props) {
  return (
    <section {...props}>
      {/* <WhatsAppWidget /> */}
      <BackToTopButton />
    </section>
  );
}
