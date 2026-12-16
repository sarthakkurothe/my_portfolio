import React from "react";

type Props = {};

export default function Contact({}: Props) {
  return (
    <div className="min-h-dvh-safe relative flex flex-col text-center max-w-7xl px-6 sm:px-10 pt-24 pb-8 justify-between mx-auto items-center gap-10">
      <h3 className="uppercase tracking-[12px] sm:tracking-[16px] md:tracking-[20px] pl-[12px] sm:pl-[16px] md:pl-[20px] text-gray-500 text-xl sm:text-2xl">
        Contact
      </h3>

      <div className="flex flex-col items-center my-auto">
        <h4 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-black dark:text-white text-center font-outfit">
          connect with me on{" "}
          <span className="underline decoration-blue-600">socials.</span>
        </h4>

        <div className="flex flex-wrap gap-6 justify-center font-outfit text-lg sm:text-xl font-extralight text-gray-500 mt-10 md:mt-14">
          <p className="hover:text-black dark:hover:text-gray-300 duration-200">
            <a
              href="https://twitter.com/SarthakKurothe"
              target="_blank"
              rel="noreferrer"
            >
              twitter
            </a>
            <span className="inline-flex">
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
                style={{ color: "currentColor", width: "14px", height: "14px" }}
              >
                <path d="M7 17L17 7"></path>
                <path d="M7 7h10v10"></path>
              </svg>
            </span>
          </p>
          <p className="hover:text-black dark:hover:text-gray-300 duration-200">
            <a
              href="https://www.linkedin.com/in/sarthakkurothe/"
              target="_blank"
              rel="noreferrer"
            >
              linkedin
            </a>
            <span className="inline-flex">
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
                style={{ color: "currentColor", width: "14px", height: "14px" }}
              >
                <path d="M7 17L17 7"></path>
                <path d="M7 7h10v10"></path>
              </svg>
            </span>
          </p>

          <p className="hover:text-black dark:hover:text-gray-300 duration-200">
            <a
              href="https://github.com/sarthakkurothe"
              target="_blank"
              rel="noreferrer"
            >
              github
            </a>
            <span className="inline-flex">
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
                style={{ color: "currentColor", width: "14px", height: "14px" }}
              >
                <path d="M7 17L17 7"></path>
                <path d="M7 7h10v10"></path>
              </svg>
            </span>
          </p>
        </div>

        <p className="mt-14 md:mt-24 text-base sm:text-xl font-md font-outfit text-gray-900 dark:text-gray-200 text-center">
          or drop a mail at{" "}
          <a
            href="mailto:reachsarthakkurothe@gmail.com"
            className="cursor-pointer break-all sm:break-normal"
          >
            <span className="link link-underline link-underline-black">
              {" "}
              reachsarthakkurothe@gmail.com
            </span>
          </a>
          <span className="inline-flex dark:text-white text-black">
            <svg
              data-testid="geist-icon"
              fill="none"
              height="24"
              shapeRendering="geometricPrecision"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
              width="24"
              style={{
                width: "15px",
                height: "14px",
              }}
            >
              <path d="M7 17L17 7"></path>
              <path d="M7 7h10v10"></path>
            </svg>
          </span>
        </p>
      </div>

      <div className="text-xs sm:text-sm pb-4 md:pb-2 items-center justify-center flex font-outfit text-gray-500">
        <p>
          website designed and developed by{" "}
          <span className="text-blue-500">
            <a
              target={"_blank"}
              href="https://github.com/sarthakkurothe"
              rel="noreferrer"
            >
              sarthak
            </a>
          </span>
        </p>
        <span className="inline-flex text-blue-500">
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
            style={{ color: "currentColor", width: "14px", height: "14px" }}
          >
            <path d="M7 17L17 7"></path>
            <path d="M7 7h10v10"></path>
          </svg>
        </span>
      </div>
    </div>
  );
}
