import "../public/css/global.css";
import "../public/css/tippy.css";
import "../public/css/customColors.css";
import "tailwindcss/tailwind.css";
import NProgress from "nprogress";
import Router, { useRouter } from "next/router";
import Head from "next/head";
import Header from "../components/Static/Header.jsx";
import Footer from "../components/Static/Footer.jsx";
import document from "next/document";

Router.onRouteChangeStart = () => NProgress.start();
Router.onRouteChangeComplete = () => NProgress.done();
Router.onRouteChangeError = () => NProgress.done();

import { ThemeProvider } from 'next-themes'

export default function AwardApp({ Component, pageProps }) {

      var toTopButton = document.getElementById("to-top-button");
      if (toTopButton) {

          window.onscroll = function() {
              if (document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
                  toTopButton.classList.remove("hidden");
              } else {
                  toTopButton.classList.add("hidden");
              }
          };
  
          // Function to scroll to the top of the page smoothly
          window.goToTop = function() {
              window.scrollTo({
                  top: 0,
                  behavior: 'smooth'
              });
          };
      }
 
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
    <div className="min-w-[85vh] max-w-screen-3xl lg:min-w-[85vh] min-h-[85vh] md:min-h-[85vh] sm:px-90 lg:px-90 mx-auto scroll-smooth w-full land z-50 sm:z-50 lg:z-50 md:z-50h-screen md:mind-h-screen sm:mind-h-screen lg:min-h-screen relative border-t-4 border-amber-600">
      <div
        className="bg-gradient-to-b z-10 opacity-[25%] absolute top-0 w-full from-amber-600 to-transparent"
        style={{ height: "600px" }}
      />
      <Head>
        <title>
         Premier Crafty - Development
        </title>
      </Head>
      <main className="md:mind-h-screen sm:mind-h-screen lg:min-h-screen transition-all duration-200 z-10 absolute inset-0 px-5 min-w-[85vh] max-w-screen-3xl lg:min-w-[85vh] min-h-[85vh] md:min-h-[85vh] sm:px-90 lg:px-90 w-full mx-auto scroll-smooth">
        <Header NavItems={NavItems} />
        <div className="block px-5 md:px-0">
          <Component {...pageProps} />
        </div>
        <button id="to-top-button" onclick="goToTop()" title="Go To Top"
          className="hidden fixed z-50 bottom-10 right-10 p-4 border-0 w-14 h-14 rounded-full shadow-md bg-purple-600 hover:bg-purple-700 text-white text-lg font-semibold transition-colors duration-300">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
              <path d="M12 4l8 8h-6v8h-4v-8H4l8-8z" />
          </svg>
          <span className="sr-only">Go to top</span>
      </button>
        <Footer />
      </main>
      <div>
        <script src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js" />
        <script src="https://unpkg.com/tippy.js@4"/>
        <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.0/jquery.min.js" />
        <script src="/js/main.js?i=2" />
        <script src="./node_modules/preline/dist/preline.js"/>
      </div>
    </div>
    </ThemeProvider>
  );
}
