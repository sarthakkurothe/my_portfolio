"use client";

import { cn } from "@/lib/utils/cn";
import React, { CSSProperties, ReactNode } from "react";

const SPEED_DURATIONS: Record<"fast" | "normal" | "slow", string> = {
  fast: "20s",
  normal: "40s",
  slow: "80s",
};

export const InfiniteMovingCards = ({
  skills,
  direction = "left",
  speed = "fast",
  pauseOnHover = true,
  className,
}: {
  skills: Array<[string, ReactNode]>;
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const animationStyle = {
    "--animation-direction": direction === "left" ? "forwards" : "reverse",
    "--animation-duration": SPEED_DURATIONS[speed],
  } as CSSProperties;

  return (
    <div
      style={animationStyle}
      className={cn(
        "scroller relative z-20 w-full max-w-[92vw] md:max-w-4xl lg:max-w-5xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]",
        className
      )}
    >
      <ul
        className={cn(
          "flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap animate-scroll",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {[false, true].map((isDuplicate) =>
          skills.map(([title, icon], index) => (
            <li
              key={isDuplicate ? `dup-${index}` : index}
              aria-hidden={isDuplicate || undefined}
              className="flex items-center gap-2 mr-3 rounded-full py-1.5 px-4 text-sm sm:text-base sm:py-2 sm:px-5 w-max bg-neutral-50 dark:bg-neutral-800 text-black dark:text-neutral-50 shadow-sm border border-neutral-300 dark:border-neutral-700 font-outfit"
            >
              {icon}
              <span>{title}</span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};
