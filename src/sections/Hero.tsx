"use client"

import memojiImage from "@/assets/images/memoji-computer.png";
import Image from "next/image";
import ArrowDown from "@/assets/icons/arrow-down.svg";
import grainImage from "@/assets/images/grain.jpg";
import StarIcon from "@/assets/icons/star.svg";
import SparkleIcon from "@/assets/icons/sparkle.svg";
import { HeroOrbit } from "@/components/HeroOrbit";

export const HeroSection = () => {
  return (
    <div
      className="relative z-0 overflow-hidden py-32 md:py-48 lg:py-60"
      id="home"
    >
      {/* Mask for the entire background to fade */}
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,_transparent,_black_10%,_black_70%,_transparent)]">
        <div
          className="absolute inset-0 -z-30 opacity-5"
          style={{ backgroundImage: `url(${grainImage.src})` }}
        ></div>

        {/* Hero Rings */}
        <div className="size-[620px] hero-ring"></div>
        <div className="size-[820px] hero-ring"></div>
        <div className="size-[1020px] hero-ring"></div>
        <div className="size-[1220px] hero-ring"></div>
        <div className="size-[1420px] hero-ring"></div>

        {/* Hero Orbits */}
        <HeroOrbit
          size={420}
          rotation={-14}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="3s"
        >
          <SparkleIcon className="size-8 text-emerald-300/20" />
        </HeroOrbit>
        <HeroOrbit
          size={420}
          rotation={79}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="3s"
        >
          <SparkleIcon className="size-5 text-emerald-300/40" />
        </HeroOrbit>
        <HeroOrbit
          size={440}
          rotation={195}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="3s"
        >
          <SparkleIcon className="size-5 text-emerald-300/20" />
        </HeroOrbit>
        <HeroOrbit
          size={520}
          rotation={-41}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="4s"
        >
          <div className="size-2 text-emerald-300/20 rounded-full"></div>
        </HeroOrbit>
        <HeroOrbit
          size={530}
          rotation={178}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="4s"
        >
          <SparkleIcon className="size-10 text-emerald-300/20" />
        </HeroOrbit>
        <HeroOrbit
          size={550}
          rotation={20}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="4s"
        >
          <StarIcon className="size-12 text-emerald-300" />
        </HeroOrbit>
        <HeroOrbit
          size={590}
          rotation={98}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="5s"
        >
          <StarIcon className="size-8 text-emerald-300" />
        </HeroOrbit>
        <HeroOrbit
          size={650}
          rotation={-5}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="5s"
        >
          <div className="size-2 text-emerald-300/20 rounded-full"></div>
        </HeroOrbit>
        <HeroOrbit
          size={710}
          rotation={144}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="5s"
        >
          <SparkleIcon className="size-14 text-emerald-300/20" />
        </HeroOrbit>
        <HeroOrbit
          size={720}
          rotation={85}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="6s"
        >
          <div className="size-3 text-emerald-300/20 rounded-full"></div>
        </HeroOrbit>
        <HeroOrbit
          size={800}
          rotation={-72}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="6s"
        >
          <StarIcon className="size-20 text-emerald-300/70" />
        </HeroOrbit>
        <HeroOrbit
          size={900}
          rotation={-920}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="6s"
        >
          <StarIcon className="size-14 text-emerald-300/70" />
        </HeroOrbit>
        <HeroOrbit
          size={1000}
          rotation={-960}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="7s"
        >
          <StarIcon className="size-8 text-emerald-300/70" />
        </HeroOrbit>
        <HeroOrbit
          size={900}
          rotation={-85}
          shouldOrbit
          orbitDuration="38s"
          shouldSpin
          spinDuration="7s"
        >
          <StarIcon className="size-10 text-emerald-300/70" />
        </HeroOrbit>
      </div>

      {/* Content Section */}
      <div className="container relative z-50">
        <div className="flex flex-col items-center">
          <Image
            src={memojiImage}
            className="size-[100px]"
            alt="Person Peeking from behind of laptop"
          />
          <div className="bg-gray-950 border border-gray-800 px-4 py-1.5 inline-flex items-center gap-4 rounded-lg">
            <div className="bg-green-500 size-2.5 rounded-full relative">
              <div className="absolute bg-green-500 rounded-full inset-0 animate-ping-large"></div>
            </div>
            <div className="text-sm font-medium">
              Available for new projects
            </div>
          </div>
        </div>
        <div className="max-w-lg mx-auto">
          <h1 className="font-serif text-3xl text-center md:text-4xl mt-4 tracking-wide">
            Hello! This is <br />
            Prabhat Ranjan
          </h1>
          <p className="mt-4 text-center text-white/60 md:text-lg">
            I specialize in transforming designs into functional, high
            performing web applications. Let&apos;s discuss your next project.
          </p>
        </div>
        <div className="flex flex-col items-center mt-8 gap-4 md:flex-row justify-center">
          <button
            className="inline-flex items-center gap-2 border border-white/10 px-6 h-12 rounded-xl hover:bg-yellow-100 hover:text-black transition-all transition-duration-300"
            onClick={() => {
              window.location.href = "#projects";
            }}
          >
            <span className="font-semibold">Explore My Work</span>
            <ArrowDown className="size-4" />
          </button>
          <button className="inline-flex items-center gap-2 border-white bg-white text-gray-900 h-12 px-6 rounded-xl cursor-pointer  hover:bg-yellow-50 hover:text-black transition-all transition-duration-300 " onClick={() => {
              window.location.href = "https://www.linkedin.com/in/prabhatranjan01";
            }}>
            <span>👋</span>
            <span className="font-semibold">Let&apos;s Connect</span>
          </button>
        </div>
      </div>
    </div>
  );
};
