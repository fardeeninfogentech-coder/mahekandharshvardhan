"use client";

const venues = [
  {
    title: (
      <>
        At <br /> The Maple, P.C. Chandra Gardens E.M. Byepass
      </>
    ),
    // place: "Hotel Marudhar Palace",
    // image: "/assets/marudhar.webp",
    link: "https://maps.app.goo.gl/YEc5V4F3TKtac7Ye7",
  },
];

export default function Venues() {
  return (
    <section
      id="venue"
      className="w-full scroll-mt-6 px-4 md:px-10 py-20 flex flex-col items-center"
    >
      {/* Heading */}
      {/* <h2
        className="text-[#BC610A] cormorant-garamond text-center
            md:text-4xl text-[26px] lg:text-[50px] leading-tight mt-2 font-semibold"
      >
        With Our Hearts With Your Presence
      </h2> */}


      {/* Pin icon */}
      {/* <svg
        className="mt-4 w-8 h-8 text-[#b8903a]"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
      </svg> */}

      {/* Cards */}
      {/* <div className="mt-5 w-full max-w-4xl grid grid-cols-1 md:grid-cols-1 gap-6 md:gap-8">
        {venues.map((v) => (
          <div key={v.title} className="flex flex-col items-center text-center">
          

            <h3 className="text-[18px] text-[#BC610A] font-serif">{v.title}</h3>

            <a
              href={v.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full rounded-full border border-[#c9a45c] bg-[#f3e4c8]/70
              py-3 text-sm text-[#BC610A] font-serif
              hover:bg-[#BC610A] hover:text-white transition-colors"
            >
              Tap For Location
            </a>
          </div>
        ))}
      </div> */}
      {/* <div className="flex flex-col-1 gap-4 justify-center items-center md:mt-22 mt-12">
        <a href="https://www.instagram.com/theinvitearc/" target="_blank">
          <img src="/assets/instagram.png" alt="icon" className="w-5 h-5" />
        </a>
      </div>
      <p className="text-xl md:text-xl lg:text-[20px] text-[#BC610A] mt-2 md:mt-2 text-center playfair-display">
        ©
        <a href="https://invitearc.com/" target="_blank">
          InviteArc
        </a>
        2026
      </p> */}

<div className="flex flex-col justify-center items-center mb-14 md:mt-22 mt-2">
          <a
            href="https://invitearc.com/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center"
          >
            {" "}
            <img
              src="/assets/invite.png"
              alt="Wedding Logo"
              className="md:w-17 w-15"
            />
          </a>

          <a
            href="https://www.instagram.com/theinvitearc/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center gap-3 font-serif text-[16px] md:text-[18px] text-[#BC610A] mt-2"
          >
            <img
              src="/assets/instagram.png"
              alt="Instagram"
              className="object-contain h-4 w-5"
            />

            <span>Follow us on Instagram</span>
          </a>
        </div>





    </section>
  );
}
