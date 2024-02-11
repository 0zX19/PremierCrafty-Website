import "../public/css/global.css";
import "../public/css/tippy.css";
import "../public/css/customColors.css";
import "tailwindcss/tailwind.css";
import NProgress from "nprogress";
import Router, { useRouter } from "next/router";
import Head from "next/head";
import { UncontrolledAlert } from "reactstrap";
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
      name: "Home",
      href: "/",
    },
    {
      link: true,
      name: "Bot Cathy",
      href: "/botcathy",
    },
    {
      link: true,
      name: "Our bots",
      href: "/ourbot",
    },
    {
      link: true,
      name: "Staff & Teams",
      href: "/staff",
    },
    {
      link: true,
      name: "Contact Us",
      href: "/contact",
    },
    {
      link: true,
      name: "Product",
      href: "/product",
    },
    {
      link: true,
      name: "Gallery",
      href: "/gallery",
    }
  ]

  return (
    <ThemeProvider defaultTheme='blue'>
    <div className="min-w-[85vh] max-w-screen-2xl lg:min-w-[85vh] min-h-[85vh] md:min-h-[85vh] sm:px-90 mx-auto scroll-smooth w-full land z-50 sm:z-50 lg:z-50 md:z-50h-screen md:mind-h-screen sm:mind-h-screen lg:min-h-screen relative border-t-4 border-amber-600">
      
      <div
        className="bg-gradient-to-b z-10 opacity-[25%] absolute top-0 w-full from-amber-600 to-transparent"
        style={{ height: "500px" }}
      />
      <Head>
        <title>
         Premier Crafty - Development
        </title>
      </Head>
      <main className="transition-all duration-200 z-10 absolute inset-0 px-5 min-w-[85vh] max-w-screen-2xl lg:min-w-[85vh] min-h-[85vh] md:min-h-[85vh] sm:px-90 w-full mx-auto">
        <Header NavItems={NavItems} />
        <div className="block px-5 md:px-0">
      {/* <UncontrolledAlert color="primary">
        <span className="alert-icon">
          <i className="ni ni-like-2"></i>
        </span>
        <span className="alert-text">
          <strong>Primary!</strong>{" "}
          This is a primary alert—check it out!
        </span>
      </UncontrolledAlert> */}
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
    <UncontrolledAlert color="warning">
        <span className="alert-icon">
          <i className="ni ni-like-2"></i>
        </span>
        <span className="alert-text">
          <strong>Warning!</strong>{" "}
          The shop is closed, open tomorrow
        </span>
      </UncontrolledAlert>
    </ThemeProvider>
  );
}
