"use client";

const requestNames = ["Awaiting your presence,"];

const requestNames2 = ["The Mishra Family."];

export default function Weather() {
  return (
    <section
      id="weather"
      className="w-full scroll-mt-6 flex flex-col items-center"
    >
      {/* RSVP Card */}
      <div
        className="
  w-full max-w-none
  rounded-2xl
  
  px-5 
  text-center  
  mb-8
"
      >
        <p className="text-[28px] sm:text-[32px] tracking-[0.2em] font-semibold font-serif uppercase text-[#89210C] mt-10">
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

          <p className="text-base sm:text-lg md:text-xl text-[#89210C] cormorant-garamond leading-5.5">
            Mahesh Kumar Mishra <br />
            9831051939
          </p>

          <p className="text-base sm:text-lg md:text-xl text-[#89210C] cormorant-garamond leading-5.5">
            Rajeev Kumar Mishra <br />
            9831699999
          </p>
        </div>
      </div>
    </section>
  );
}
