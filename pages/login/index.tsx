"use client";

import Button from "@/components/Button";
import Image from "next/image";
import { NextPage } from "next";
import React, { useState } from "react";
import Link from "next/link";
import styles from "@/styles/Login.module.css";
import wildLogo from "@/public/wild-logo.svg";
import steamLogo from "@/public/steam-logo.svg";
import background from "@/public/login-background.jpeg";
import eyeIcon from "@/public/eye-icon.svg";

const Login: NextPage = () => {

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempted with:", { email, password });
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
            alt={"Login background"}
            width={354}
            height={480}
            className={styles.loginBackground}
          />
          <Image
            src={wildLogo}
            alt="WILD Logo"
            width={200}
            height={200}
            className={styles.wildLogo}
          />
        </div>

        {/* Right Section: Login Form */}
        <div className={styles.formSection}>
          <h1 className={styles.title}>Welcome!</h1>
          <form onSubmit={handleLogin} className={styles.form}>
            {/* Email Input */}
            <div className={styles.inputGroup}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                required
              />
            </div>

            {/* Password Input */}
            <div className={styles.inputGroup}>
              <label htmlFor="password" className={styles.label}>
                Password
              </label>
              <div className={styles.inputWrapper}>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={styles.input}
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
                  />
                </button>

              </div>
              <Link href="/forgot-password" className={styles.forgotPassword}>
                Forgot password?
              </Link>
            </div>

            {/* Buttons */}
            <div className={styles.buttonGroup}>
              <Button type="submit" variant="primary">
                Login
              </Button>
              <Link href="/signup" passHref legacyBehavior>
                <Button variant="secondary">
                  Sign up
                </Button>
              </Link>
            </div>

            <span className={styles.orText}>or</span>

            {/* Sign in with Steam */}
            <button type="button" className={styles.steamButton}>
              <Image
                src={steamLogo}
                alt={""}
                width={25}
                height={25}
              /> Sign in with Steam
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;