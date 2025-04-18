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
import { motion, AnimatePresence } from "framer-motion";

const Login: NextPage = () => {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");
  const [age, setAge] = useState<string>("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempted with:", { email, password });
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Signup attempted with:", { username, age });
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
            alt={"Logo background"}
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
                    <Button
                      variant="secondary"
                      onClick={() => setIsLogin(false)}
                    >
                      Sign up
                    </Button>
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
                  {/* Username Input */}
                  <div className={styles.inputGroup}>
                    <label htmlFor="username" className={styles.label}>
                      Username
                    </label>
                    <input
                      type="text"
                      id="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className={styles.input}
                      required
                    />
                  </div>

                  {/* Age Input */}
                  <div className={styles.inputGroup}>
                    <label htmlFor="age" className={styles.label}>
                      Age
                    </label>
                    <input
                      type="number"
                      id="age"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className={`${styles.input} ${styles.ageInput}`}
                      min="13"
                      required
                    />
                  </div>

                  {/* Buttons */}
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