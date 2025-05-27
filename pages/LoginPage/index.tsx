import Image from "next/image";
import { NextPage } from "next";
import React from "react";
import wildLogo from "@/public/wild-horizontal-logo.svg";
import Link from "next/link";
import SteamButton from "@/shared/ui/buttons/SteamButtom";
import HexBackground from "@/shared/ui/background/HexBackground";
const Login: NextPage = () => {
  return (
    <HexBackground>
      {/* Background image */}

      {/* Main content container */}
      <div className='z-50 flex flex-col items-center justify-center gap-6 w-[min(90%,900px)] h-[min(90%,550px)] overflow-hidden max-w-[900px] max-md:w-[90%] max-md:h-[min(90%,450px)] max-sm:w-[95%] max-sm:h-[min(90%,400px)]'>
        <Link
          href='../'
          className='absolute top-4 left-8 text-blue-400 hover:text-blue-300  no-underline text-lg font-medium'
        >
          &lt; Back
        </Link>

        <Image
          src={wildLogo}
          alt='WILD Logo'
          className='z-10'
          style={{
            width: "clamp(250px, 45vw, 400px)",
            height: "clamp(105px, 22vw, 168px)",
          }}
          priority
        />

        <div className='flex flex-col text-center gap-2 text-white'>
          <h1 className='font-orbitron font-bold text-5xl leading-[55px] tracking-[.1008px]'>
            Win and Rise
          </h1>
          <h1 className='font-orbitron font-bold text-5xl leading-[55px] tracking-[.1008px]'>
            Become part of WILD
          </h1>
          <p className='font-inter font-medium text-lg leading-[30px] tracking-[.1008px] mt-2'>
            It&#39;s a community, discipline, and a path for growth.
          </p>
        </div>
        <SteamButton />
      </div>
    </HexBackground>
  );
};

export default Login;
