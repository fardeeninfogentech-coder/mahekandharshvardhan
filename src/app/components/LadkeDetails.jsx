"use client";
import { useState } from "react";
import ScratchText from "../components/ScratchText";
import MarriageCountdown from "../components/MarriageCountdown";
import Events from "../components/Events";
import Weather from "../components/Weather";
import Venues from "../components/Venues";

export default function LadkeDetails() {
 

  return (
    <>
      <div className="mx-auto w-full max-w-4xl text-center md:p-2 mt-4">
        <br />
        <p className="text-[17px] md:text-2xl text-[#BC610A] playfair-display">
          With the blessings of the Almighty, please join us to celebrate
        </p>
        <div className="mt-8 text-center">
          <h2 className="text-[#BC610A] cormorant-garamond text-center mt-14 md:text-4xl text-[38px] lg:text-[60px] leading-tight font-bold">
            Harshvardhan
          </h2>
          <p className="text-[#BC610A] playfair-display lg:text-[30px] md:text-2xl text-[16px]">
            (Grandson of Smt. Rani Devi & Late Shri Nand Kishore Mishra)
          </p>
          <p className="text-[#BC610A] playfair-display lg:text-[30px] md:text-2xl mt-2 text-[16px]">
            (Son of Smt. Radha & Shri Arun Kumar Mishra)
          </p>

          <h2 className="text-[#BC610A] cormorant-garamond text-center text-[38px] sm:text-7xl lg:text-[60px] leading-tighter font-bold mt-2">
            <span className="text-[#BC610A] playfair-display text-center md:text-3xl text-[22px] lg:text-[36px] leading-tight font-medium">
              With
            </span>
            <br />
            Mahek
          </h2>
          <p className="text-[#BC610A] playfair-display lg:text-[30px] md:text-2xl text-[16px]">
            (Granddaughter Smt. Usha & Late Shri Dilip Kumar Khemka)
          </p>
          <p className="text-[#BC610A] playfair-display lg:text-[30px] md:text-2xl mt-2 text-[16px]">
            (Daughter of Smt. Shradha & Shri Kshitij Khemka)
          </p>

          <p className="text-[#BC610A] playfair-display lg:text-[30px] md:text-2xl mt-4 text-[17px]">
            as they embark on a beautiful journey of love and companionship.
          </p>

          <MarriageCountdown />
          {/* <ScratchText onReveal={() => setRevealed(true)} />

          {revealed && (
            <div className="countdown-fade-in">
              <MarriageCountdown />
            </div>
          )} */}
        </div>
      </div>
      <Events />

      <Weather />
      <Venues />
    </>
  );
}
