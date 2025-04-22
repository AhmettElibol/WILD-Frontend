"use client";

import Button from "@/components/Button";
import Input from "@/components/Input";
import Image from "next/image";
import { NextPage } from "next";
import React, { useState } from "react";
import Link from "next/link";
import wildLogo from "@/public/wild-logo.svg";
import steamLogo from "@/public/steam-logo.svg";
import background from "@/public/login-background.jpeg";
import eyeIcon from "@/public/eye-icon.svg";
import { motion, AnimatePresence } from "framer-motion";
import { useInput } from "@/hooks/useInput";

const Login: NextPage = () => {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const validateEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const validatePassword = (value: string) => value.length >= 6;
  const validateUsername = (value: string) => value.length >= 3;
  const validateAge = (value: string) => parseInt(value) >= 13;

  // Login inputs
  const emailInput = useInput("", validateEmail);
  const passwordInput = useInput("", validatePassword);

  // Sign up inputs
  const usernameInput = useInput("", validateUsername);
  const ageInput = useInput("", validateAge);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.hasError && !passwordInput.hasError) {
      console.log("Login attempted with:", {
        email: emailInput.value,
        password: passwordInput.value,
      });
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.hasError && !ageInput.hasError) {
      console.log("Signup attempted with:", {
        username: usernameInput.value,
        age: ageInput.value,
      });
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div
      className="flex justify-center items-center min-h-screen bg-gradient-to-b from-black/50 to-black/50 bg-cover p-4 sm:p-2"
      style={{ backgroundImage: `url(${background.src})` }}
    >
      <div className="flex flex-row w-[min(90%,791px)] min-h-[482px] bg-black overflow-hidden max-w-[791px] max-md:flex-col max-md:w-[90%] max-md:min-h-auto max-sm:w-[95%]">
        {/* Left Section: Logo */}
        <div className="flex justify-center items-center relative w-[45%] max-md:w-full max-md:h-[200px] max-sm:h-[150px]">
          <Image
            src={background}
            alt="Logo background"
            className="object-cover z-0 absolute inset-0 max-md:h-full"
            fill
          />
          <Image
            src={wildLogo}
            alt="WILD Logo"
            className="z-10 absolute max-md:w-[min(150px,50vw)] max-sm:w-[min(120px,60vw)]"
            style={{ width: 'min(200px, 40vw)', height: 'auto' }}
          />
        </div>

        {/* Right Section: Login/Sign up Form */}
        <div className="flex-1 p-8 text-white max-md:p-6 max-sm:p-4">
          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div
                key="login"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <h1 className="font-sans text-[clamp(1.5rem,5vw,1.8rem)] text-primary-blue pb-4 max-sm:text-[clamp(1.2rem,6vw,1.5rem)]">
                  Welcome!
                </h1>
                <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="font-sans text-[clamp(0.8rem,3vw,0.9rem)] text-secondary-gray ml-2 w-fit max-sm:text-[clamp(0.7rem,3vw,0.8rem)]"
                    >
                      Email
                    </label>
                    <Input
                      type="email"
                      value={emailInput.value}
                      onChange={emailInput.handleInputChange}
                      onBlur={emailInput.handleInputBlur}
                      hasError={emailInput.hasError}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="password"
                      className="font-sans text-[clamp(0.8rem,3vw,0.9rem)] text-secondary-gray ml-2 w-fit max-sm:text-[clamp(0.7rem,3vw,0.8rem)]"
                    >
                      Password
                    </label>
                    <div className="relative w-full">
                      <Input
                        type={showPassword ? "text" : "password"}
                        value={passwordInput.value}
                        onChange={passwordInput.handleInputChange}
                        onBlur={passwordInput.handleInputBlur}
                        hasError={passwordInput.hasError}
                        required
                      />

                      <button
                        type="button"
                        onClick={togglePasswordVisibility}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer flex items-center justify-center"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        <Image
                          src={eyeIcon}
                          alt="Toggle password visibility"
                          width={20}
                          height={20}
                          style={{ width: 'clamp(16px, 4vw, 20px)', height: 'auto' }}
                        />
                      </button>
                    </div>

                    <Link
                      href="/forgot-password"
                      className="self-end text-[clamp(0.75rem,2.5vw,0.85rem)] text-secondary-gray no-underline hover:underline font-sans max-sm:text-[clamp(0.65rem,2.5vw,0.75rem)]"
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <div className="flex items-center gap-4 mt-4 flex-wrap max-md:flex-col max-md:gap-3">
                    <Button type="submit" variant="primary">
                      Login
                    </Button>
                    <Button variant="secondary" onClick={() => setIsLogin(false)}>
                      Sign up
                    </Button>
                  </div>

                  <span className="text-[#a1a1aa] text-[clamp(0.8rem,2.5vw,0.9rem)] text-center font-sans max-sm:text-[clamp(0.7rem,2.5vw,0.8rem)]">
                    or
                  </span>

                  <button
                    type="button"
                    className="font-sans py-2.5 bg-white text-black cursor-pointer flex justify-center items-center gap-2 w-full hover:bg-[#e5e5e5] text-[clamp(0.9rem,4vw,1rem)] max-md:py-2 max-sm:text-[clamp(0.8rem,4vw,0.9rem)]"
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
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="signup"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 50, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <h1 className="font-sans text-[clamp(1.5rem,5vw,1.8rem)] text-primary-blue pb-4 max-sm:text-[clamp(1.2rem,6vw,1.5rem)]">
                  Join WILD!
                </h1>
                <form onSubmit={handleSignup} className="flex flex-col gap-4 w-full">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="username"
                      className="font-sans text-[clamp(0.8rem,3vw,0.9rem)] text-secondary-gray ml-2 w-fit max-sm:text-[clamp(0.7rem,3vw,0.8rem)]"
                    >
                      Username
                    </label>
                    <Input
                      type="text"
                      value={usernameInput.value}
                      onChange={usernameInput.handleInputChange}
                      onBlur={usernameInput.handleInputBlur}
                      hasError={usernameInput.hasError}
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="age"
                      className="font-sans text-[clamp(0.8rem,3vw,0.9rem)] text-secondary-gray ml-2 w-fit max-sm:text-[clamp(0.7rem,3vw,0.8rem)]"
                    >
                      Age
                    </label>
                    <Input
                      type="number"
                      value={ageInput.value}
                      onChange={ageInput.handleInputChange}
                      onBlur={ageInput.handleInputBlur}
                      hasError={ageInput.hasError}
                      min="13"
                      required
                    />
                  </div>

                  <div className="flex items-center gap-4 mt-4 flex-wrap max-md:flex-col max-md:gap-3">
                    <Button type="submit" variant="primary">
                      Join
                    </Button>
                  </div>
                  <label
                    onClick={() => setIsLogin(true)}
                    className="font-sans text-[clamp(0.8rem,3vw,0.9rem)] text-secondary-gray ml-2 w-fit max-sm:text-[clamp(0.7rem,3vw,0.8rem)] cursor-pointer hover:underline"
                  >
                    Back to Login
                  </label>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default Login;