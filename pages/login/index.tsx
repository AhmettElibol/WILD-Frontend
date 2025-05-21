"use client";

import Image from "next/image";
import { NextPage } from "next";
import React from "react";
import wildLogo from "@/public/wild-horizontal-logo.svg";
import steamLogo from "@/public/steam-logo.svg";
import background from "@/public/login-background.jpeg";

const Login: NextPage = () => {
  return (
    <div
      className="flex justify-center items-center min-h-screen p-4 sm:p-2"
      style={{
        background: "linear-gradient(to left, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/hex.svg')",
        backgroundSize: "cover",
      }}
    >
      <Image
        src={background}
        alt="Gradient background"
        className="object-cover z-[-1] absolute inset-0 h-full"
        priority={true}
      />
      <div className="flex flex-col items-center justify-center w-[min(90%,900px)] h-[min(90%,550px)] overflow-hidden max-w-[900px] max-md:w-[90%] max-md:h-[min(90%,450px)] max-sm:w-[95%] max-sm:h-[min(90%,400px)]">
        <button
          type="button"
          className="absolute top-4 left-4 text-blue-400 hover:text-blue-300 hover:underline text-lg font-medium"
          onClick={() => window.history.back()}
        >
          &lt; Back
        </button>
        <Image
          src={wildLogo}
          alt="WILD Logo"
          className="z-10 w-[400px] h-[168px] max-md:w-[300px] max-md:h-[126px] max-sm:w-[250px] max-sm:h-[105px]"
          style={{ width: 'clamp(250px, 45vw, 400px)', height: 'clamp(105px, 22vw, 168px)' }}
          priority={true}
        />
        <div className="flex flex-col text-center mt-6 text-white">
          <h1 className="font-orbitron font-bold text-5xl leading-[55px] tracking-[0.1px]">Win and Rise</h1>
          <h1 className="font-orbitron font-bold text-5xl leading-[55px] tracking-[0.1px] mt-1">Become part of WILD</h1>
          <p className="font-inter font-medium text-lg leading-[30px] tracking-[0.1px] mt-4">It&#39;s a community, discipline, and a path for growth.</p>
        </div>
        <button
          type="button"
          className="font-sans py-2.5 bg-gradient-to-r from-[#00C4CC] to-[#0084FF] text-black cursor-pointer flex justify-center items-center gap-2 w-[315px] h-[41px] hover:opacity-90 text-[clamp(0.9rem,4vw,1rem)] max-md:py-2 max-sm:text-[clamp(0.8rem,4vw,0.9rem)] mt-20"
          style={{ minWidth: '315px', minHeight: '41px' }}
        >
          <Image
            src={steamLogo}
            alt="Steam Logo"
            width={25}
            height={25}
            style={{ width: 'clamp(20px, 5vw, 25px)', height: 'auto' }}
          />
          Sign in via Steam
        </button>
      </div>
    </div>
  );
};

export default Login;