"use client";

const venues = [
  {
    title: (
      <>
        At <br /> The Maple, P.C. Chandra Gardens E.M. Byepass
      </>
    ),
    
    link: "https://maps.app.goo.gl/YEc5V4F3TKtac7Ye7",
  },
];

export default function Venues() {
  return (
    <section
      id="venue"
      className="w-full scroll-mt-6 px-4 md:px-10 pb-10 pt-6 flex flex-col items-center"
    >
     

<div className="flex flex-col justify-center items-center md:mt-22 mt-2">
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
