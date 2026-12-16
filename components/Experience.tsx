import { motion } from "framer-motion";
import React from "react";
import ExperienceCard from "./ExperienceCard";
import experiencesData from "../data/experience.json";
import type { ExperienceItem } from "@/types/portfolio";

export default function Experience() {
  const experiences = experiencesData.experience as ExperienceItem[];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      viewport={{ once: true }}
      className="flex flex-col relative min-h-dvh-safe text-center md:text-left max-w-7xl px-4 sm:px-6 md:px-10 pt-24 pb-10 justify-center mx-auto items-center gap-6 md:gap-8"
    >
      <h3 className="uppercase tracking-[12px] sm:tracking-[16px] md:tracking-[20px] pl-[12px] sm:pl-[16px] md:pl-[20px] text-gray-400 text-xl sm:text-2xl">
        Experience
      </h3>

      <div className="w-full flex space-x-6 md:space-x-10 overflow-x-scroll px-2 sm:px-6 md:px-10 py-6 snap-x snap-mandatory scrollbar-track-transparent scrollbar-thin xl:space-x-14 dark:scrollbar-track-transparent scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-300/20 scrollbar-thumb-rounded-full">
        {experiences.map((experience) => (
          <ExperienceCard
            key={`${experience.company}-${experience.startDate}`}
            clogo={experience.clogo}
            title={experience.title}
            company={experience.company}
            point1={experience.point1}
            point2={experience.point2}
            point3={experience.point3}
            startDate={experience.startDate}
            endDate={experience.endDate}
          />
        ))}
      </div>
    </motion.div>
  );
}
