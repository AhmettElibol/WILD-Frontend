"use client";

import Image from "next/image";
import { NextPage } from "next";
import React from "react";
import wildLogo from "@/public/wild-logo.svg";
import steamLogo from "@/public/steam-logo.svg";
import background from "@/public/login-background.jpeg";

const Login: NextPage = () => {
  return (
    <div
      className="flex justify-center items-center min-h-screen bg-gradient-to-b from-black/50 to-black/50 bg-cover p-4 sm:p-2"
      style={{ backgroundImage: `url(${background.src})` }}
    >
      <div className="flex flex-col w-[min(90%,791px)] h-[min(90%,480px)] bg-black overflow-hidden max-w-[791px] max-md:w-[90%] max-md:h-[min(90%,400px)] max-sm:w-[95%] max-sm:h-[min(90%,350px)]">
        {/* Top Section: Logo */}
        <div className="flex justify-center items-center relative w-full h-[380px]">
          <Image
            src={background}
            alt="Logo background"
            className="object-cover z-0 absolute inset-0 h-full"
            fill
          />
          <Image
            src={wildLogo}
            alt="WILD Logo"
            className="z-10 absolute w-[min(150px,50vw)] sm:w-[min(120px,60vw)]"
            style={{ width: 'min(200px, 40vw)', height: 'auto' }}
          />
        </div>

        {/* Bottom Section: Login/Sign up Form */}
        <div className="flex-1 p-8 text-white max-md:p-6 max-sm:p-4">
          <div className="flex flex-col gap-4 w-full justify-center items-center">
            <button
              type="button"
              className="font-sans py-2.5 bg-white text-black cursor-pointer flex justify-center items-center gap-2 w-[315px] h-[41px] hover:bg-[#e5e5e5] text-[clamp(0.9rem,4vw,1rem)] max-md:py-2 max-sm:text-[clamp(0.8rem,4vw,0.9rem)]"
              style={{ minWidth: '315px', minHeight: '41px' }}
            >
              <Image
                src={steamLogo}
                alt="Steam Logo"
                width={25}
                height={25}
                style={{ width: 'clamp(20px, 5vw, 25px)', height: 'auto' }}
              />
              Sign in with Steam
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;