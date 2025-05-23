import Image from "next/image";
import steamLogo from "@/public/steam-logo.svg"; // adjust path

export default function SteamButton() {
  return (
    <button
      type='button'
      className='font-sans py-2.5 bg-gradient-to-r from-[#00C4CC] to-[#0084FF] text-black cursor-pointer flex justify-center items-center gap-2 w-[315px] h-[41px] hover:opacity-90 text-[clamp(.9rem,4vw,1rem)] max-md:py-2 max-sm:text-[clamp(.8rem,4vw,.9rem)] mt-20'
      style={{ minWidth: "315px", minHeight: "41px" }}
    >
      <Image
        src={steamLogo}
        alt='Steam Logo'
        width={25}
        height={25}
        style={{ width: "clamp(20px, 5vw, 25px)", height: "auto" }}
      />
      Sign in via Steam
    </button>
  );
}
