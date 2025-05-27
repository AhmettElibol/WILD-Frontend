import Image from "next/image";
import smokeBg from "@/public/artistic-blurry-colorful-wallpaper-background.png";

// components/layout/HexBackground.tsx
type HexBackgroundProps = {
  children: React.ReactNode;
};
export default function HexBackground({ children }: HexBackgroundProps) {
  return (
    // <div
    //   className='relative flex justify-center items-center p-4 sm:p-2 overflow-hidden'
    // style={{
    //   backgroundImage: "url('/hex.svg')",
    //   backgroundSize: "cover",
    //   backgroundRepeat: "no-repeat",
    //   backgroundPosition: "center",
    //   height: "100vh", // fill viewport height
    //   minHeight: "100vh", // just in case
    // }}
    // >
    <div
      className='relative flex justify-center items-center p-4 sm:p-2 overflow-hidden '
      style={{ height: "100vh" }}
    >
      <Image
        src={smokeBg}
        alt='Smoke Background'
        fill
        className='object-cover opacity-100'
        priority
      />
      <div
        className='absolute inset-0 z-50 w-full  bg-gradient-to-r from-[#101730] to-transparent animated-shadow'
        style={{ height: "100%" }}
      ></div>

      {children}
    </div>
  );
}
