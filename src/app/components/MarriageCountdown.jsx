"use client";
import { useEffect, useState } from "react";
import { SectionDivider } from "./Events";

export default function MarriageCountdown() {
  const TARGET_DATE = new Date("2027-01-26").getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 12,
    minutes: 28,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = TARGET_DATE - now;

      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
        });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));

      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );

      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({
        days,
        hours,
        minutes,
        seconds,
      });
    };

    updateCountdown();

    // Update every second
    const interval = setInterval(updateCountdown, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="bg-[url('/assets/bg_four.webp')] bg-cover bg-no-repeat">
       
 <div className="flex items-center w-full mt-12 mb-9 md:my-14">
      <div className="flex-1">
        <div className="border-t-2 border-[#BC610A]" />
        <div className="border-t border-[#BC610A] mt-1" />
      </div>

      <span className="mx-4 text-[#BC610A] text-lg leading-none">✦</span>

      <div className="flex-1">
        <div className="border-t-2 border-[#BC610A]" />
        <div className="border-t border-[#BC610A] mt-1" />
      </div>
    </div>






        <h2 className="text-[30px] md:text-xl lg:text-[16px] text-center text-[#BC610A] cormorant-garamond  font-semibold">
          Counting down to <span className="text-[37px] md:text-xl lg:text-[16px] text-center text-[#BC610A] italianno-regular font-bold">Their</span> Forever ~
        </h2>

        <div className="flex md:gap-12 sm:gap-2 gap-1.5 justify-center items-center mt-6">
          <div className="border px-2.5 sm:px-4 py-1 bg-[#F8F4EA] border-[#BC610A] rounded-md">
            <h2 className="text-[26px] md:text-4xl lg:text-[52px] text-center text-[#BC610A] playfair-display w-10">
              {" "}
              {timeLeft.days}
            </h2>
            <h2 className="text-[10px] md:text-2xl lg:text-[15px] text-center text-black playfair-display uppercase">
              Days{" "}
            </h2>
          </div>
          <div className="border px-2.5 sm:px-4 py-1 bg-[#F8F4EA] border-[#BC610A] rounded-md ">
            <h2 className="text-[26px] md:text-4xl lg:text-[52px] text-center text-[#BC610A] playfair-display w-10">
              {" "}
              {timeLeft.hours}
            </h2>
            <h2 className="text-[10px] md:text-2xl lg:text-[15px] text-center text-black playfair-display uppercase">
              Hours
            </h2>
          </div>
          <div className="border px-2.5 sm:px-4 py-1 bg-[#F8F4EA] border-[#BC610A] rounded-md">
            <h2 className="text-[26px] md:text-4xl lg:text-[52px] text-center text-[#BC610A] playfair-display w-10">
              {" "}
              {timeLeft.minutes}
            </h2>
            <h2 className="text-[10px] md:text-2xl lg:text-[15px] text-center text-black playfair-display uppercase">
              Minutes
            </h2>
          </div>
          <div className="border px-2.5 sm:px-4 py-1 bg-[#F8F4EA] border-[#BC610A] rounded-md">
            <h2 className="text-[26px] md:text-4xl lg:text-[52px] text-center text-[#BC610A] playfair-display w-10">
              {timeLeft.seconds}
            </h2>
            <h2 className="text-[10px] md:text-2xl lg:text-[15px] text-center text-black playfair-display uppercase">
              Seconds
            </h2>
          </div>
        </div>
      </div>
    </>
  );
}
