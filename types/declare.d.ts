declare module "@material-tailwind/react/utils/withMT" {
	interface withMT {
		(tailwindConfig: import("tailwindcss").Config): import("tailwindcss").Config;
	}
}
