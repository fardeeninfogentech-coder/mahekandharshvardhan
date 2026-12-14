"use client";

import LadkeDetails from "../components/LadkeDetails";
import Venues from "../components/Venues";
export default function HeroSection() {
  return (
    <>
      {/* STICKY BACKGROUND SECTION */}
      <section className="relative w-full overflow-x-clip">
        <div
          className="sticky top-0 w-full min-h-screen -mb-[100vh] bg-top bg-no-repeat"
          style={{
            backgroundImage: "url('/assets/family-bg_new4.webp')",
            backgroundColor: "#faf4e8",
            backgroundSize: "100% 100%",
          }}
        />
        {/* SCROLLING CONTENT */}

        <div className="relative z-10 flex w-full flex-col items-center">
          <img
            src="/assets/bg_top.webp"
            alt="Shree Ganesh"
            className="w-full"
          />
          <div className="w-full sm:px-8 md:px-12 lg:px-16 px-10">
            <div className="mt-0 flex flex-col items-center justify-center md:mt-8">
              <img
                src="/assets/ganeshjiupdated.png"
                alt="Shree Ganesh"
                className="w-[150px] sm:w-[170px] md:w-[200px]"
              />
              <p className="text-[14px] md:text-2xl text-[#BC610A] playfair-display text-center mt-3">
                वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। <br />
                निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
              </p>
              <p className="text-[14px] md:text-2xl text-[#BC610A] playfair-display text-center mt-2">
                परम पूज्य संत गुरु जन एवं पितृ <br />
                देवताओ को शुभाशीर्वाद। <br />
              </p>
            </div>

            {/* WEDDING LOGO */}
            <div className="mt-8 flex flex-col items-center text-center md:mt-10">
              <img
                src="/assets/logo.png"
                alt="Wedding Logo"
                className="w-[150px] sm:w-[220px] md:w-[280px]"
              />
            </div>

            <LadkeDetails />
          </div>

          <img
            src="/assets/bg_bottom.webp"
            alt="Shree Ganesh"
            className="w-full mt-20"
          />
          <Venues />
        </div>

      </section>
    </>
  );
}
