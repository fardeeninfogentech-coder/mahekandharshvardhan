'use client';
import { useState } from "react";
import ScratchText from "../components/ScratchText";
import MarriageCountdown from "../components/MarriageCountdown";
import LadkiEvents from "../components/LadkiEvents";
import Wardrobe from "../components/Wardrobe";
import PhotoGallery from "../components/PhotoGallery";
import LadkiWeather from "../components/LadkiWeather";
import Venues from "../components/Venues";

export default function LadkiDetails() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="mx-auto w-full max-w-4xl text-center md:p-2">
      <p className="text-[17px] md:text-2xl text-[#BC610A] playfair-display">
        With the blessing of Late Banshi Lal Garg & Late Ramkali Devi
      </p> <br />
      <p className="text-[17px] md:text-2xl text-[#BC610A] playfair-display">
        We cordially invite you to the wedding ceremony of their Granddaughter
      </p>

      <div className="mt-8 text-center">
        <h2 className="text-[#BC610A] font-pinyon-script text-center mt-14 md:text-4xl text-[38px] lg:text-[60px] leading-tight font-bold">
          Harshvardhan
        </h2>

        <p className="text-[#BC610A] playfair-display lg:text-[30px] md:text-2xl mt-2 text-[16px]">
          (D/o Mr. Devendra & Mrs. Ritu Garg)
        </p>

        <h2 className="text-[#BC610A] font-pinyon-script text-center text-[38px] sm:text-7xl lg:text-[60px] leading-tight font-bold">
          <span className="text-[#BC610A] playfair-display text-center md:text-3xl text-[28px] lg:text-[36px] leading-tight font-medium">
            With
          </span>
          <br />
          Mahek
        </h2>

        <p className="text-[#BC610A] playfair-display lg:text-[30px] md:text-2xl mt-2 text-[16px]">
          (S/o Mr. Mahesh & Mrs. Namrata Agarwal)
        </p>

        <ScratchText onReveal={() => setRevealed(true)} />

       {revealed && (
      <div className="countdown-fade-in">
        <MarriageCountdown />
      </div>
    )}
    

        <LadkiEvents />
        <Wardrobe />
        <PhotoGallery />
        <LadkiWeather />
        <Venues />
      </div>
    </div>
  );
}