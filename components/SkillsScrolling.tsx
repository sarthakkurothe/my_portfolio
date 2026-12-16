"use client";

import { ReactNode } from "react";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import { STACKS } from "@/data/stacks";

const skillsArr = Object.entries(STACKS);
const chunkSize = Math.ceil(skillsArr.length / 4);
const skillChunks: Array<Array<[string, ReactNode]>> = Array.from(
  { length: 4 },
  (_, index) => skillsArr.slice(index * chunkSize, (index + 1) * chunkSize)
);

export function SkillsScrolling() {
  return (
    <div className="w-full py-6 md:py-10 rounded-md flex flex-col antialiased bg-white dark:bg-black items-center justify-center relative overflow-hidden">
      {skillChunks.map((chunk, index) => (
        <InfiniteMovingCards
          key={index}
          skills={chunk}
          direction={index % 2 === 0 ? "right" : "left"}
          speed="slow"
        />
      ))}
    </div>
  );
}
