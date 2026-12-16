import fs from "fs/promises";
import path from "path";
import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import type { Project } from "@/types/portfolio";

export default function Home({
  projects,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <div
      id="mainBody"
      className="dark:bg-black bg-white text-black dark:text-white h-dvh-safe snap-y snap-proximity md:snap-mandatory overflow-y-scroll overflow-x-hidden z-0 scrollbar-track-transparent scrollbar-thumb-slate-500/20 scrollbar-thin"
    >
      <Head>
        <title>Sarthak Kurothe</title>
        <meta
          name="description"
          content="Sarthak Kurothe is a software developer, expertise in both frontend and backend frameworks. Explore Sarthak's latest projects and accomplishments, and learn more about his expertise in software development. Connect with Sarthak today to collaborate on your next software development project."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/png" href="/sk-logo.png" />
        <link rel="apple-touch-icon" href="/sk-logo.png" />
      </Head>

      {/* Header */}
      <Header />

      {/* Hero */}
      <section id="hero" className="snap-start">
        <Hero />
      </section>

      {/* About */}
      <section id="about" className="snap-center">
        <About />
      </section>

      {/* Experience */}
      <section id="experience" className="snap-center">
        <Experience />
      </section>

      {/* Skills */}
      <section id="skills" className="snap-center">
        <Skills />
      </section>

      {/* Projects */}
      <section id="projects" className="snap-center">
        <Projects data={projects} />
      </section>

      {/* Contact */}
      <section id="contact" className="snap-start">
        <Contact />
      </section>
    </div>
  );
}

export const getStaticProps: GetStaticProps<{ projects: Project[] }> = async () => {
  const filePath = path.join(process.cwd(), "data", "data.json");
  const rawData = await fs.readFile(filePath, "utf-8");
  const parsed = JSON.parse(rawData) as { projects: Project[] };

  return {
    props: {
      projects: parsed.projects,
    },
  };
};
