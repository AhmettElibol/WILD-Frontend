import Image from "next/image";
import steamLogo from "@/public/steam-logo.svg"; // adjust path

function SteamButton() {
  return (
    <button
      type='button'
      className='relative z-[900] font-sans py-2.5 w-[315px] h-[41px] min-h-[41px] bg-gradient-to-r from-custom-cyan to-custom-blue text-black cursor-pointer flex justify-center items-center gap-2 hover:opacity-90 text-[clamp(.9rem,4vw,1rem)] max-md:py-2 max-sm:text-[clamp(.8rem,4vw,.9rem)] before:absolute before:inset-0 before:z-[-1] before:blur-md before:rounded-md before:bg-gradient-to-r before:from-custom-cyan before:to-custom-blue'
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

export default SteamButton;
