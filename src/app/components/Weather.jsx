
"use client";

const requestNames = ["Awaiting your presence,"];

const requestNames2 = [
  "The Mishra Family.",
  
  
];

export default function Weather() {
  return (
   <section
  id="weather"
  className="w-full scroll-mt-6 flex flex-col items-center"
>
      {/* RSVP Card */}
      <div
        className="
  w-full max-w-none h-95
  rounded-2xl
  bg-[url('/assets/rsvp_bg.webp')]
  bg-cover bg-center bg-no-repeat
  px-5 py-10
  text-center  shadow-[0_20px_50px_rgba(0,0,0,0.15)]
  mb-8
"
      >
        <p className="text-[28px] sm:text-[32px] tracking-[0.2em] font-bold uppercase text-[#89210C] mt-10 great-vibes-regular">
          RSVP
        </p>

        <div className="mt-4 space-y-2">
          {requestNames.map((name) => (
            <p
              key={name}
              className="text-xl sm:text-2xl text-[#89210C] font-serif"
            >
              {name}
            </p>
          ))}
        </div>

        <div className="mt-3 space-y-2">
          {requestNames2.map((name) => (
            <p
              key={name}
              className="text-base sm:text-lg md:text-xl text-[#89210C] cormorant-garamond"
            >
              {name}
            </p>
          ))}


            <p
            
              className="text-base sm:text-lg md:text-xl text-[#89210C] cormorant-garamond leading-5.5"
            >
            Mahesh Kumar Mishra <br/>
  9831051939
            </p>


             <p
            
              className="text-base sm:text-lg md:text-xl text-[#89210C] cormorant-garamond leading-5.5"
            >
           Rajeev Kumar Mishra <br/>
  9831699999
            </p>
        </div>
      </div>
    </section>
  );
}
