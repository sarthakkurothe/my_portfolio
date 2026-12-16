import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";
import type { ExperienceItem } from "@/types/portfolio";

export default function ExperienceCard({
  clogo,
  title,
  company,
  point1,
  point2,
  point3,
  startDate,
  endDate,
}: ExperienceItem) {
  return (
    <article className="flex flex-col rounded-r-lg flex-shrink-0 snap-center backdrop-blur-sm font-outfit bg-slate-200/20 dark:bg-[#141414] transition-transform duration-200 overflow-hidden py-7 px-5 md:py-12 md:px-10 border-l-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 w-[85vw] sm:w-[75vw] md:w-[68vw] md:max-w-2xl lg:max-w-3xl">
      <div className="flex items-center">
        <motion.div
          initial={{ opacity: 0, x: -5 }}
          transition={{ duration: 1 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <Image
            src={clogo}
            width={55}
            height={55}
            className="object-cover h-10 w-10 rounded-full object-center xl:w-[55px] xl:h-[55px]"
            alt={`${company} logo`}
          />
        </motion.div>
        <div className="md:pl-4 pl-6 text-left">
          <h4 className="md:text-xl text-lg font-medium md:font-semibold text-black dark:text-white">{title}</h4>
          <p className="font-medium text-sm md:text-base md:pt-1 text-gray-800 dark:text-gray-300">{company}</p>
        </div>
      </div>

      <div className="text-left mt-4 md:mt-6">

        <p className="lowercase py-2 text-xs sm:text-sm text-gray-800 dark:text-gray-400">
          {startDate} - {endDate}
        </p>

        <ul className="list-disc space-y-3 md:space-y-4 ml-5 dark:font-light font-normal text-black dark:text-gray-200 text-sm md:text-base mt-3 md:mt-4">
          {[point1, point2, point3].filter(Boolean).map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
