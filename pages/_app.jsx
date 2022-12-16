import "../public/css/global.css";
import "../public/css/tippy.css";
import "../public/css/customColors.css";
import "tailwindcss/tailwind.css";
import NProgress from "nprogress";
import Router, { useRouter } from "next/router";
import Head from "next/head";

import Header from "../components/Static/Header.jsx";
import Footer from "../components/Static/Footer.jsx";

Router.onRouteChangeStart = () => NProgress.start();
Router.onRouteChangeComplete = () => NProgress.done();
Router.onRouteChangeError = () => NProgress.done();

import { ThemeProvider } from 'next-themes'

export default function AwardApp({ Component, pageProps }) {
 
  const NavItems = [
    {
      link: true,
      name: "Bot Cathy",
      // icon: "fas fa-robot",
      // activeIcon: "fas fa-robot",
      href: "/",
    },
    {
      link: true,
      name: "About Us",
      // icon: "fa-solid fa-clipboard",
      // activeIcon: "fa-solid fa-clipboard",
      href: "/about",
    },
    {
      link: true,
      name: "Partners",
      // icon: "fal fa-handshake",
      // activeIcon: "fa fa-handshake",
      href: "/partners",
    },
    {
      link: true,
      name: "Staff & Teams",
      // icon: "fa-solid fa-user-tie",
      // activeIcon: "fa-solid fa-user-tie",
      href: "/staff",
    },
    {
      link: true,
      name: "Contact Us",
      // icon: "fal fa-phone",
      // activeIcon: "fal fa-phone",
      href: "/contact",
    },
    {
      link: true,
      name: "Feedback",
      // icon: "💘",
      // activeIcon: "💘",
      href: "/feedback",
    }
  ]

  return (
    <ThemeProvider defaultTheme='blue'>
    <div className="h-screen relative border-t-4 border-amber-600 animate-pulse">
      <div
        className="bg-gradient-to-b z-10 opacity-[25%] absolute top-0 w-full from-amber-600 to-transparent animate-pulse" 
        style={{ height: "500px" }}
      />
      <Head>
        <title>
         Premier Crafty - Development
        </title>
      </Head>
      <main className="transition-all duration-200 z-10 absolute inset-0 px-5 h-screen max-w-7xl w-full mx-auto scroll-smooth">
        <Header NavItems={NavItems} />
        <div className="block px-5 md:px-0">
          <Component {...pageProps} />
        </div>
        <Footer />
      </main>
      <div>
        <script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js" />
        <script src="https://unpkg.com/tippy.js@4"/>
        <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js" />
        <script src="/js/main.js?i=2" />
      </div>
    </div>
    </ThemeProvider>
  );
}
