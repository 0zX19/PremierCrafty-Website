"use client";

import React from "react";
import Proviers from "@components/provider/Providers";
import BackToTopButton from "@components/BackToTopButton";
import BGLayout from "@components/cosmetic/BGLayout";
import Footer from "@components/static/Footer";
import Navbar from "@components/static/Navbar";

const Layout = ({ children }) => {
  return (
    <Proviers defaultTheme="blue">
      <main className="land relative z-50 w-full min-w-[320px] scroll-smooth border-t-4 border-color_custom-800 sm:z-50 md:z-50 lg:z-50">
        <BGLayout />
        <Navbar />
        <div className="z-20 min-w-[320px] scroll-smooth px-5 transition-all duration-200">
          {children}
        </div>
        <BackToTopButton />
        <Footer />
      </main>
    </Proviers>
  );
};

export default Layout;
