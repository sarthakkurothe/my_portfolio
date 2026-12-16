import Link from "next/link";
import React from "react";
import { Cursor, useTypewriter } from "react-simple-typewriter";
import BackgroundCircles from "./BackgroundCircles";
import Image from "next/image";

const buttonClasses = "heroButton"

type Props = {};

export default function Hero({ }: Props) {
  const [text, count] = useTypewriter({
    words: [
      "Hey, I'm Sarthak Kurothe ;)",
      "Building systems that scale.",
      "Passionate about backend engineering.",
      "Fascinated by payments & distributed systems.",
      "Curious mind. Engineering mindset.",
    ],
    loop: true,
    delaySpeed: 1000,
    typeSpeed: 50,
    deleteSpeed: 20,
  });
  return (
    <div className="pt-16 md:pt-28 min-h-screen flex flex-col space-y-8 items-center justify-center text-center overflow-hidden">
      <BackgroundCircles />
      <Image
        width={200}
        height={200}
        className="relative h-32 w-32 rounded-full mx-auto object-cover"
        src="/extraImages/image.png"
        alt="sarthak kurothe profile image"
        priority={true}
      />

      <div className="z-20">
        <h2 className="text-sm text-gray-800 dark:text-gray-400 uppercase tracking-[8px] md:tracking-[15px] pb-2 font-outfit">
          Software Engineer
        </h2>
        <h1 className="pt-2 text-3xl md:text-4xl lg:text-6xl font-semibold px-16 text-black dark:text-gray-200">
          <span className="mr-3 font-outfit text-black dark:text-gray-200">{text}</span>
          <Cursor cursorBlinking={false} />
        </h1>

        <div className="pt-4 lg:pt-4 font-outfit px-4 md:px-0">
          <Link href="#about" className={`inline-block ${buttonClasses}`}>
            about
          </Link>
          <Link href="#experience" className={`inline-block ${buttonClasses}`}>
            experience
          </Link>
          <Link href="#skills" className={`inline-block ${buttonClasses}`}>
            skills
          </Link>
          <Link href="#projects" className={`inline-block ${buttonClasses}`}>
            projects
          </Link>
        </div>
      </div>
    </div>
  );
}
