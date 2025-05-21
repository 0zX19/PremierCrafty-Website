import ErrorPage from "../../components/pages/ErrorPage";

/**
 * @type {import('next').Metadata}
 */
export const metadata = { title: "404: Page Not Found" };

const UnkownPage = () => {
	const messages = [
		"Have you lost your way, kiddo?",
		"Damn it! This dead-end road.",
		"The Aurors blocked this road, Harry!",
	];

	return <ErrorPage code={404} message={messages[Math.floor(Math.random() * messages.length)] || "Page not found."} />;
};

export default UnkownPage;
