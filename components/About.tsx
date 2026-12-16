import { motion } from "framer-motion";
import React from "react";
import Image from "next/image";
import profilePic from "public/extraImages/profile1.jpg";

type Props = {};

export default function About({ }: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      transition={{
        duration: 1.5,
      }}
      viewport={{
        once: true,
      }}
      className="flex flex-col relative min-h-dvh-safe text-center md:text-left max-w-7xl px-6 sm:px-10 pt-24 pb-12 justify-center mx-auto items-center gap-8 md:gap-12"
    >
      <h3 className="uppercase tracking-[12px] sm:tracking-[16px] md:tracking-[20px] pl-[12px] sm:pl-[16px] md:pl-[20px] text-gray-400 text-xl sm:text-2xl">
        About
      </h3>

      <div className="flex flex-col md:flex-row items-center justify-evenly gap-6 md:gap-10 w-full">
        <Image
          width={350}
          height={450}
          src={profilePic}
          className="flex-shrink-0 w-40 h-40 rounded-xl object-cover md:rounded-lg md:w-64 md:h-96 xl:w-[350px] xl:h-[450px]"
          alt="sarthak kurothe profile image"
          priority={false}
          placeholder="blur"
        />

        <div className="px-0 md:px-4 lg:px-16 text-black dark:text-white max-w-2xl">
          <h4 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-outfit md:ml-6">
            $: /whoami
          </h4>

          <div className="bg-blue-300/20 dark:bg-blue-300/10 py-[6px] md:ml-6 inline-flex items-center rounded-2xl gap-1 mt-2 text-blue-600">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="icon icon-tabler icon-tabler-point-filled animate-pulse ml-3 h-4 w-4 pt-[2px]"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
              <path
                d="M12 7a5 5 0 1 1 -4.995 5.217l-.005 -.217l.005 -.217a5 5 0 0 1 4.995 -4.783z"
                strokeWidth="0"
                fill="currentColor"
              ></path>
            </svg>
            <p className="font-outfit mr-5 text-[12px] font-light">
              open to opportunities
            </p>
          </div>

          <p className="text-sm md:text-base lg:text-lg font-light md:px-7 pt-3 font-outfit">
            Welcome to my digital abode! <br />
            <br /> I am a{" "}
            <span className="text-blue-500 font-semibold">
              Software Engineer
            </span>{" "}
            at Visa, working with the CMS PD team. I enjoy designing and building
            scalable, reliable, and secure backend systems, with a focus on
            microservices, distributed systems, and payment technologies.
            <br />
            <br />
            To see my work or projects feel free to check out my{" "}
            <span className="text-blue-500 font-semibold">
              <a
                href="https://github.com/sarthakkurothe"
                target={"_blank"}
                rel="noreferrer"
              >
                portfolio
                <span className="inline-flex text-black dark:text-white">
                  <svg
                    data-testid="geist-icon"
                    fill="none"
                    height="24"
                    shapeRendering="geometricPrecision"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                    width="24"
                    style={{
                      color: "currentColor",
                      width: "14px",
                      height: "14px",
                    }}
                  >
                    <path d="M7 17L17 7"></path>
                    <path d="M7 7h10v10"></path>
                  </svg>
                </span>
              </a>
            </span>
            , a collection of many projects showcasing my skills.
            <br /> <br /> Alongside my tech endeavors, I am an avid reader and
            enjoy delving into subjects such as astronomy while enjoying a{" "}
            <span className="text-blue-500 font-semibold">
              sip of diet coke ;)
            </span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
