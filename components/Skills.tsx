import { motion } from "framer-motion";
import React from "react";
import { SkillsScrolling } from "./SkillsScrolling";

type Props = {};

function Skills({}: Props) {
  return (
    <motion.div className="flex relative flex-col text-center max-w-[2000px] px-4 xl:px-10 min-h-dvh-safe pt-24 pb-12 justify-center items-center gap-8 md:gap-12 mx-auto">
      <h3 className="uppercase tracking-[12px] sm:tracking-[16px] md:tracking-[20px] pl-[12px] sm:pl-[16px] md:pl-[20px] text-gray-400 text-xl sm:text-2xl z-10">
        Skills
      </h3>
      <SkillsScrolling />
    </motion.div>
  );
}

export default Skills;
