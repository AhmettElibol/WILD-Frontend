"use client";

import Button from "@/components/Button";
import Input from "@/components/Input";
import Image from "next/image";
import { NextPage } from "next";
import React, { useState } from "react";
import Link from "next/link";
import styles from "@/styles/Login.module.css";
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

  //Sign up inputs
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
    <div className={styles.pageContainer}>
      <div className={styles.container}>
        {/* Left Section: Logo */}
        <div className={styles.logoSection}>
          <Image
            src={background}
            alt="Logo background"
            className={styles.loginBackground}
            fill
          />
          <Image
            src={wildLogo}
            alt="WILD Logo"
            className={styles.wildLogo}
            style={{ width: 'min(200px, 40vw)', height: 'auto' }}
          />
        </div>

        {/* Right Section: Login/Sign up Form */}
        <div className={styles.formSection}>
          <AnimatePresence mode="wait">
            {isLogin ? (
              <motion.div
                key="login"
                initial={{ x: -30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={styles.formWrapper}
              >
                <h1 className={styles.title}>Welcome!</h1>
                <form onSubmit={handleLogin} className={styles.form}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="email" className={styles.label}>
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

                  <div className={styles.inputGroup}>
                    <label htmlFor="password" className={styles.label}>
                      Password
                    </label>
                    <div className={styles.inputWrapper}>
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
                        className={styles.eyeIconButton}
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

                    <Link href="/forgot-password" className={styles.forgotPassword}>
                      Forgot password?
                    </Link>
                  </div>

                  <div className={styles.buttonGroup}>
                    <Button type="submit" variant="primary">
                      Login
                    </Button>
                    <Button variant="secondary" onClick={() => setIsLogin(false)}>
                      Sign up
                    </Button>
                  </div>

                  <span className={styles.orText}>or</span>

                  <button type="button" className={styles.steamButton}>
                    <Image
                      src={steamLogo}
                      alt="Steam Logo"
                      width={25}
                      height={25}
                      style={{ width: 'clamp(20px, 5vw, 25px)', height: 'auto' }}
                    /> Sign in with Steam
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
                className={styles.formWrapper}
              >
                <h1 className={styles.title}>Join WILD!</h1>
                <form onSubmit={handleSignup} className={styles.form}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="username" className={styles.label}>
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

                  <div className={styles.inputGroup}>
                    <label htmlFor="age" className={styles.label}>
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

                  <div className={styles.buttonGroup}>
                    <Button type="submit" variant="primary">
                      Join
                    </Button>
                  </div>
                  <label
                    onClick={() => setIsLogin(true)}
                    className={`${styles.label} ${styles.backLabel}`}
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