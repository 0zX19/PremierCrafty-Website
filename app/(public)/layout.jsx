import "@/app/globals.css";
import "@/public/css/customColors.css";
import "@/public/css/global.css";
import "@/public/css/tippy.css";

import LayoutServer from "./_components/layout/LayoutServer";

/**
 * @param {object} props
 * @param {React.ReactElement} [props.children]
 */
export default async function PublicRootLayout({ children }) {
	return <LayoutServer>{children}</LayoutServer>;
}
