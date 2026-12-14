"use client";
import { useEffect, useRef, useState } from "react";

function Reveal({ from = "bottom", className = "", children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hidden = from === "top" ? "-translate-y-full" : "translate-y-full";

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        className={`transition-all duration-1000 ease-out motion-reduce:transition-none ${
          show ? "translate-y-0 opacity-100" : `${hidden} opacity-0`
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function SectionDivider() {
  return (
    <div className="flex items-center w-full my-12 md:my-14">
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
  );
}

export default function Events() {
  return (
    <div
      id="itinerary"
      className="flex scroll-mt-6 flex-col justify-center mt-10 lg:mt-40 items-center"
    >
      {/* <p className="md:text-2xl text-[16px] text-[#BC610A] playfair-display">
        Three days of celebration
      </p> */}
      <h2
        className="text-[#BC610A] cormorant-garamond text-center
            md:text-5xl text-[30px] lg:text-[80px] leading-tight mt-2 font-semibold"
      >
        Wedding Events
      </h2>

      {/* <h2 className="text-white bg-[#BC610A] playfair-display text-[18px] md:text-xl lg:text-[30px] mt-5 border px-6 py-2 rounded-xl">
        Saturday, 23rd January 2027
      </h2> */}

      <div className="relative w-full md:w-2/3 mt-12 rounded-[10px] overflow-hidden min-h-[460px] md:min-h-[750px] lg:min-h-[850px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/assets/sangeet_h.webp"
            className="w-full h-full object-fill"
            alt=""
          />
        </div>

        {/* Top Image */}
        <Reveal from="top" className="relative z-10">
          <img
            src="/assets/sangeet_top.webp"
            alt="Wedding Logo"
            className="w-full h-auto block"
          />
        </Reveal>

        {/* Content */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-start px-6 lg:px-20 pt-44 md:pt-100">
          {/* <h2 className="text-[#f0d9a4] great-vibes-regular text-[28px] md:text-5xl lg:text-[40px] leading-tight font-semibold ">
            Tilak & Sangeet
          </h2> */}
           <h2 className="text-[#f0d9a4] italianno-regular text-[32px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
           
           Glitter & Grooves
          </h2>
          <p className="text-[#f0d9a4] playfair-display text-base md:text-lg mt-3">
            Saturday, 23rd January 2027
          </p>
          <p className="text-[#f0d9a4] playfair-display text-base md:text-lg mt-3">
            Tilak - 5:15 pm <br /> Sangeet - 7:15 pm
          </p>

          <p className="text-[#f0d9a4] playfair-display text-base md:text-lg mt-2 text-center">
            Royal Courtyard <br /> Nalban
          </p>

          <a
            href="https://maps.app.goo.gl/HkQeGZ859eLwJFb87"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f0d9a4] underline text-[14px] mt-1 playfair-display"
          >
            See the route
          </a>
        </div>
      </div>

      <SectionDivider />

      {/* <h2 className="text-white bg-[#BC610A] playfair-display text-[18px] md:text-xl lg:text-[30px] mt-5 border px-6 py-2 rounded-xl">
        Sunday, 24th January 2027
      </h2> */}

      <div className="relative w-full md:w-2/3 rounded-[10px] overflow-hidden min-h-[520px] md:min-h-[750px] lg:min-h-[900px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/assets/bhaat_bg.webp"
            className="w-full h-full object-fill"
            alt=""
          />
        </div>

        <Reveal from="bottom" className="absolute bottom-0 right-0 z-10 w-1/3">
          <img
            src="/assets/bhaat_bottom.png"
            alt="Wedding Decoration"
            className="w-full block rounded-[10px]"
          />
        </Reveal>

        {/* Content */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-start px-6 lg:px-20 pt-37 md:pt-60 lg:pt-80">
          <h2 className="text-[#8B2635] great-vibes-regular text-[34px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
            Bhaat & Mehendi 
          </h2>
           <h2 className="text-[#8B2635] italianno-regular text-[24px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
           
           (Tints of Tradition) 
          </h2>
          <p className="text-[#8B2635] playfair-display text-base md:text-lg mt-3">
            Sunday, 24th January 2027
          </p>
          <p className="text-[#8B2635] playfair-display text-base md:text-lg mt-2">
          <b> Mehendi -</b> 11:15 am <br/>
          <b> Bhaat -</b> 1:15 pm
          </p>
          <p className="text-[#8B2635] playfair-display text-base md:text-lg mt-2">
            14th Floor, Ekta Residency <br />
            174/A Maniktala Main Road
          </p>
          <a
            href="https://maps.app.goo.gl/8BQPD19tiuiAmwbd6"
            className="text-[#8B2635] underline md:text-sm text-[14px] mt-1 playfair-display"
            target="_blank"
          >
            See the route
          </a>
        </div>
      </div>

      <SectionDivider />

      <div className="relative w-full md:w-2/3 flex flex-col items-center justify-center bg-[url('/assets/haldi_n2.webp')]  bg-cover bg-no-repeat rounded-[10px]">
        {/* Background Image */}
        <Reveal from="bottom">
          <img
            src="/assets/haldi_bottom.webp"
            alt="Wedding Logo"
            className="w-full rounded-[10px]"
          />
        </Reveal>

        {/* Content on Top */}
        <div className="absolute inset-0 flex flex-col items-center justify-start rounded-2xl px-6 lg:px-20 mt-45 md:mt-70 lg:mt-40">
          <h2 className="text-[#BC610A] great-vibes-regular text-[32px] md:text-5xl lg:text-[40px] leading-tight font-semibold">
            Haldi
          </h2>
           <h2 className="text-[#BC610A] italianno-regular text-[24px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
           
           (Denim - Yellow Affair) 
          </h2>
          <p className="text-[#BC610A] playfair-display text-base md:text-lg mt-3">
            Tuesday, 26th January 2027
          </p>
          <p className="text-[#BC610A] playfair-display text-base md:text-lg mt-2">
            8:15 am
          </p>

          <p className="text-[#BC610A] playfair-display text-base md:text-lg mt-2 text-center">
            Terrace, Ekta Residency <br />
            174/A Maniktala Main Road
          </p>

          <a
            href="https://maps.app.goo.gl/8BQPD19tiuiAmwbd6"
            className="text-[#BC610A] underline md:text-sm text-[14px] mt-1 playfair-display"
            target="_blank"
            rel="noopener noreferrer"
          >
            See the route
          </a>
        </div>
      </div>

      <SectionDivider />

      <div className="relative w-full md:w-2/3 rounded-[10px] overflow-hidden min-h-[520px] md:min-h-[900px] lg:min-h-[900px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/assets/wedding_bg.webp"
            className="w-full h-full object-fill"
            alt=""
          />
        </div>

        {/* Top Image */}
        <div className="flex items-center justify-center border-3 border-amber-950">
          <Reveal from="top" className="w-2/7">
            <img
              src="/assets/wedding_top.png"
              alt="Wedding Jhoomer"
              className="w-full block jhoomer-animation"
            />
          </Reveal>
        </div>

        {/* Content */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-start px-6 lg:px-20 pt-34 md:pt-60 lg:pt-100">
          <h2 className="text-[#5A5B33] great-vibes-regular text-[30px] md:text-3xl lg:text-[40px] leading-tight font-semibold">
            Wedding
          </h2>
          <h2 className="text-[#5A5B33] italianno-regular text-[24px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
           
           (Entwined In Eternity) 
          </h2>
          <p className="text-[#5A5B33] playfair-display text-base md:text-lg mt-3">
            Tuesday, 26th January 2027
          </p>

          <p className="text-[#5A5B33] playfair-display text-base md:text-lg text-center mt-2">
            <b>Baraat -</b> 2:15 pm
          </p>
          <p className="text-[#5A5B33] playfair-display text-base md:text-lg mt-2">
            Ground Floor, Ekta Residency <br />
            174/A Maniktala Main Road
          </p>
          <a
            href="https://maps.app.goo.gl/8BQPD19tiuiAmwbd6"
            className="text-[#5A5B33] underline md:text-sm text-[14px] mt-1 playfair-display"
            target="_blank"
          >
            See the route
          </a>

          <p className="text-[#5A5B33] playfair-display text-base md:text-lg text-center mt-2">
            <b>Varmala -</b> 4:15 pm
            <br /> <b>Pheras -</b> 7:15 pm
          </p>

          <p className="text-[#5A5B33] playfair-display text-base md:text-lg mt-2 text-center">
            The Maple, P.C. Chandra <br /> Gardens, E.M. Byepass
          </p>

          <a
            href="https://maps.app.goo.gl/YEc5V4F3TKtac7Ye7"
            className="text-[#5A5B33] underline md:text-sm text-[14px] mt-1 playfair-display"
            target="_blank"
          >
            See the route
          </a>
        </div>
      </div>

      <SectionDivider />
    </div>
  );
}


updated code for event.jsx


Old code is downwords:

"use client";
import { useEffect, useRef, useState } from "react";

function Reveal({ from = "bottom", className = "", children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hidden = from === "top" ? "-translate-y-full" : "translate-y-full";

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        className={`transition-all duration-1000 ease-out motion-reduce:transition-none ${
          show ? "translate-y-0 opacity-100" : `${hidden} opacity-0`
        }`}
      >
        {children}
      </div>
    </div>
  );
}

export default function Events() {
  return (
    <div
      id="itinerary"
      className="flex scroll-mt-6 flex-col justify-center mt-10 lg:mt-40 items-center"
    >
      {/* <p className="md:text-2xl text-[16px] text-[#BC610A] playfair-display">
        Three days of celebration
      </p> */}
      <h2
        className="text-[#BC610A] cormorant-garamond text-center
            md:text-5xl text-[30px] lg:text-[80px] leading-tight mt-2 font-semibold"
      >
        Wedding Events
      </h2>

      {/* <h2 className="text-white bg-[#BC610A] playfair-display text-[18px] md:text-xl lg:text-[30px] mt-5 border px-6 py-2 rounded-xl">
        Saturday, 23rd January 2027
      </h2> */}

      <div className="relative w-full md:w-2/3 mt-12 rounded-[10px] overflow-hidden min-h-[460px] md:min-h-[750px] lg:min-h-[850px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/assets/sangeet_h.webp"
            className="w-full h-full object-fill"
            alt=""
          />
        </div>

        {/* Top Image */}
        <Reveal from="top" className="relative z-10">
          <img
            src="/assets/sangeet_top.webp"
            alt="Wedding Logo"
            className="w-full h-auto block"
          />
        </Reveal>

        {/* Content */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-start px-6 lg:px-20 pt-44 md:pt-100">
          {/* <h2 className="text-[#f0d9a4] great-vibes-regular text-[28px] md:text-5xl lg:text-[40px] leading-tight font-semibold ">
            Tilak & Sangeet
          </h2> */}
           <h2 className="text-[#f0d9a4] italianno-regular text-[32px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
           
           Glitter & Grooves
          </h2>
          <p className="text-[#f0d9a4] playfair-display text-base md:text-lg mt-3">
            Saturday, 23rd January 2027
          </p>
          <p className="text-[#f0d9a4] playfair-display text-base md:text-lg mt-3">
            Tilak - 5:15 pm <br /> Sangeet - 7:15 pm
          </p>

          <p className="text-[#f0d9a4] playfair-display text-base md:text-lg mt-2 text-center">
            Royal Courtyard <br /> Nalban
          </p>

          <a
            href="https://maps.app.goo.gl/HkQeGZ859eLwJFb87"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f0d9a4] underline text-[14px] mt-1 playfair-display"
          >
            See the route
          </a>
        </div>
      </div>

      <div className="flex items-center w-full mt-16 mb-13">
        <div className="flex-1">
          <div className="border-t-2 border-[#BC610A]" />
          <div className="border-t border-[#BC610A] mt-1" />
        </div>

        <span className="mx-4 text-[#BC610A] text-lg">✦</span>

        <div className="flex-1">
          <div className="border-t-2 border-[#BC610A]" />
          <div className="border-t border-[#BC610A] mt-1" />
        </div>
      </div>

      {/* <h2 className="text-white bg-[#BC610A] playfair-display text-[18px] md:text-xl lg:text-[30px] mt-5 border px-6 py-2 rounded-xl">
        Sunday, 24th January 2027
      </h2> */}

      <div className="relative w-full md:w-2/3 mt-4 rounded-[10px] overflow-hidden min-h-[520px] md:min-h-[750px] lg:min-h-[900px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/assets/bhaat_bg.webp"
            className="w-full h-full object-fill"
            alt=""
          />
        </div>

        <Reveal from="bottom" className="absolute bottom-0 right-0 z-10 w-1/3">
          <img
            src="/assets/bhaat_bottom.png"
            alt="Wedding Decoration"
            className="w-full block rounded-[10px]"
          />
        </Reveal>

        {/* Content */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-start px-6 lg:px-20 pt-37 md:pt-60 lg:pt-80">
          <h2 className="text-[#8B2635] great-vibes-regular text-[34px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
            Bhaat & Mehendi 
          </h2>
           <h2 className="text-[#8B2635] italianno-regular text-[24px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
           
           (Tints of Tradition) 
          </h2>
          <p className="text-[#8B2635] playfair-display text-base md:text-lg mt-3">
            Sunday, 24th January 2027
          </p>
          <p className="text-[#8B2635] playfair-display text-base md:text-lg mt-2">
          <b> Mehendi -</b> 11:15 am <br/>
          <b> Bhaat -</b> 1:15 pm
          </p>
          <p className="text-[#8B2635] playfair-display text-base md:text-lg mt-2">
            14th Floor, Ekta Residency <br />
            174/A Maniktala Main Road
          </p>
          <a
            href="https://maps.app.goo.gl/8BQPD19tiuiAmwbd6"
            className="text-[#8B2635] underline md:text-sm text-[14px] mt-1 playfair-display"
            target="_blank"
          >
            See the route
          </a>
        </div>
      </div>

      <div className="flex items-center w-full mt-16 mb-13">
        <div className="flex-1">
          <div className="border-t-2 border-[#BC610A]" />
          <div className="border-t border-[#BC610A] mt-1" />
        </div>

        <span className="mx-4 text-[#BC610A] text-lg">✦</span>

        <div className="flex-1">
          <div className="border-t-2 border-[#BC610A]" />
          <div className="border-t border-[#BC610A] mt-1" />
        </div>
      </div>

    

      <div className="relative w-full md:w-2/3 flex flex-col items-center justify-center bg-[url('/assets/haldi_n2.webp')]  bg-cover bg-no-repeat mt-8 rounded-[10px]">
        {/* Background Image */}
        <Reveal from="bottom">
          <img
            src="/assets/haldi_bottom.webp"
            alt="Wedding Logo"
            className="w-full rounded-[10px]"
          />
        </Reveal>

        {/* Content on Top */}
        <div className="absolute inset-0 flex flex-col items-center justify-start rounded-2xl px-6 lg:px-20 mt-45 md:mt-70 lg:mt-40">
          <h2 className="text-[#BC610A] great-vibes-regular text-[32px] md:text-5xl lg:text-[40px] leading-tight font-semibold">
            Haldi
          </h2>
           <h2 className="text-[#BC610A] italianno-regular text-[24px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
           
           (Denim - Yellow Affair) 
          </h2>
          <p className="text-[#BC610A] playfair-display text-base md:text-lg mt-3">
            Tuesday, 26th January 2027
          </p>
          <p className="text-[#BC610A] playfair-display text-base md:text-lg mt-2">
            8:15 am
          </p>

          <p className="text-[#BC610A] playfair-display text-base md:text-lg mt-2 text-center">
            Terrace, Ekta Residency <br />
            174/A Maniktala Main Road
          </p>

          <a
            href="https://maps.app.goo.gl/8BQPD19tiuiAmwbd6"
            className="text-[#BC610A] underline md:text-sm text-[14px] mt-1 playfair-display"
            target="_blank"
            rel="noopener noreferrer"
          >
            See the route
          </a>
        </div>
      </div>

       <div className="flex items-center w-full mt-16 mb-13">
        <div className="flex-1">
          <div className="border-t-2 border-[#BC610A]" />
          <div className="border-t border-[#BC610A] mt-1" />
        </div>

        <span className="mx-4 text-[#BC610A] text-lg">✦</span>

        <div className="flex-1">
          <div className="border-t-2 border-[#BC610A]" />
          <div className="border-t border-[#BC610A] mt-1" />
        </div>
      </div>

      <div className="relative w-full md:w-2/3 mt-4 rounded-[10px] overflow-hidden min-h-[520px] md:min-h-[900px] lg:min-h-[900px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/assets/wedding_bg.webp"
            className="w-full h-full object-fill"
            alt=""
          />
        </div>

        {/* Top Image */}
        <div className="flex items-center justify-center border-3 border-amber-950">
          <Reveal from="top" className="w-2/7">
            <img
              src="/assets/wedding_top.png"
              alt="Wedding Jhoomer"
              className="w-full block jhoomer-animation"
            />
          </Reveal>
        </div>

        {/* Content */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-start px-6 lg:px-20 pt-34 md:pt-60 lg:pt-100">
          <h2 className="text-[#5A5B33] great-vibes-regular text-[30px] md:text-3xl lg:text-[40px] leading-tight font-semibold">
            Wedding
          </h2>
          <h2 className="text-[#5A5B33] italianno-regular text-[24px] md:text-4xl lg:text-[40px] leading-tight font-semibold">
           
           (Entwined In Eternity) 
          </h2>
          <p className="text-[#5A5B33] playfair-display text-base md:text-lg mt-3">
            Tuesday, 26th January 2027
          </p>

          <p className="text-[#5A5B33] playfair-display text-base md:text-lg text-center mt-2">
            <b>Baraat -</b> 2:15 pm
          </p>
          <p className="text-[#5A5B33] playfair-display text-base md:text-lg mt-2">
            Ground Floor, Ekta Residency <br />
            174/A Maniktala Main Road
          </p>
          <a
            href="https://maps.app.goo.gl/8BQPD19tiuiAmwbd6"
            className="text-[#5A5B33] underline md:text-sm text-[14px] mt-1 playfair-display"
            target="_blank"
          >
            See the route
          </a>

          <p className="text-[#5A5B33] playfair-display text-base md:text-lg text-center mt-2">
            <b>Varmala -</b> 4:15 pm
            <br /> <b>Pheras -</b> 7:15 pm
          </p>

          <p className="text-[#5A5B33] playfair-display text-base md:text-lg mt-2 text-center">
            The Maple, P.C. Chandra <br /> Gardens, E.M. Byepass
          </p>

          <a
            href="https://maps.app.goo.gl/YEc5V4F3TKtac7Ye7"
            className="text-[#5A5B33] underline md:text-sm text-[14px] mt-1 playfair-display"
            target="_blank"
          >
            See the route
          </a>
        </div>
      </div>

      <div className="flex items-center w-full mt-16">
        <div className="flex-1">
          <div className="border-t-2 border-[#BC610A]" />
          <div className="border-t border-[#BC610A] mt-1" />
        </div>

        <span className="mx-4 text-[#BC610A] text-lg">✦</span>

        <div className="flex-1">
          <div className="border-t-2 border-[#BC610A]" />
          <div className="border-t border-[#BC610A] mt-1" />
        </div>
      </div>
    </div>
  );
}
