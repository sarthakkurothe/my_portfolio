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
      className="flex flex-col relative min-h-screen text-center md:text-left md:flex-row max-w-7xl md:px-10 justify-evenly mx-auto items-center"
    >
      <h3 className="absolute top-32 uppercase tracking-[20px] text-gray-400 text-2xl pl-6">
        Experience
      </h3>

      <div className="w-full mt-20 flex space-x-10 overflow-x-scroll p-10 snap-x snap-mandatory scrollbar-track-transparent scrollbar-thin xl:space-x-14 dark:scrollbar-track-transparent scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-300/20 scrollbar-thumb-rounded-full">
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
