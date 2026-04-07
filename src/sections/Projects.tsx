import Image from "next/image";
import darkSaasLandingPage from "@/assets/images/obys.png";
import lightSaasLandingPage from "@/assets/images/studyNotion.png";
import aiStartupLandingPage from "@/assets/images/foodOrder.png";
import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";

const portfolioProjects = [
  {
    company: "Awarded Website",
    year: "JS + GSAP",
    title: "Obys Agency",
    results: [
      { title: "Creative Modern Animation" },
      { title: "Responsive in Phone" },
      { title: "Smooth Scroll" },
    ],
    link: "https://obys-ayushmaanxs.netlify.app/",
    image: darkSaasLandingPage,
  },
  {
    company: "Ed Tech Platform",
    year: "MERN",
    title: "Study Notion",
    results: [
      { title: "Advanced Study Environment" },
      { title: "Add and Delete Courses" },
      { title: "Admin / Student / Faculty Page" },
    ],
    link: "",
    image: lightSaasLandingPage,
  },
  {
    company: "Food Ordering App",
    year: "ReactJS",
    title: "Eat N Repeat",
    results: [
      { title: "Based on Swiggy API" },
      { title: "Improved site speed by 50%" },
      { title: "Cart Option Enabled" },
    ],
    link: "",
    image: aiStartupLandingPage,
  },
];

export const ProjectsSection = () => {
  return (
    <section className="pb-16 lg:py-24" id="projects">
      <div className="container">
        <SectionHeader
          eyebrow="Real World Results"
          title="Featured Projects"
          description="See how I transformed concepts into engaging digital experiences."
        />
        <div className="flex flex-col mt-10 gap-20 md:mt-20">
          {portfolioProjects.map((project, projectIndex) => (
            <Card
              key={project.title}
              className="px-8 pt-8 pb-0 md:pt-12 md:px-10 lg:pt-16 lg:px-20 sticky"
              style={{ top: `calc(64px + ${projectIndex * 40}px)` }}
            >
              <div className="lg:grid lg:grid-cols-2 lg:gap-16">
                <div className="lg:pb-16">
                  <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex font-bold uppercase tracking-widest text-sm gap-2 text-transparent bg-clip-text">
                    <span>{project.company} </span>
                    <span>&bull;</span>
                    <span>{project.year}</span>
                  </div>

                  <h3 className="font-serif text-2xl mt-2 md:mt-5 md:text-4xl">
                    {project.title}
                  </h3>
                  <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />
                  <ul className="flex flex-col gap-4 mt-4 md:mt-5">
                    {project.results.map((result,resultIndex) => (
                      <li key={resultIndex} className="flex gap-2 text-sm md:text-base text-white/50">
                        <CheckCircleIcon className="size-5 md:size-6" />
                        <span>{result.title}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={project.link}>
                    <button className="bg-white text-gray-950 h-12 w-full rounded-xl font-semibold inline-flex items-center justify-center gap-2 mt-8 md:w-auto px-6  hover:bg-yellow-100 hover:text-black transition-all transition-duration-300">
                      <span>Visit Live Site</span>
                      <ArrowUpRightIcon className="size-4" />
                    </button>
                  </a>
                </div>
                <div className="relative">
                  <Image
                    src={project.image}
                    alt={project.title}
                    className="mt-8 -mb-4 md:-mb-0 lg:mt-0 lg:absolute lg:h-full lg:w-auto lg:max-w-none"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
