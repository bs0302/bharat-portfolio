import { caseStudies, projectsIntro } from "../../data/projects";
import { Container } from "../common/Container";
import { SectionHeader } from "../common/SectionHeader";
import { ProjectCaseStudy } from "../projects/ProjectCaseStudy";
export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative isolate overflow-hidden py-24 lg:py-[180px]"
    >
      {" "}
      <Container>
        {" "}
        <SectionHeader
          badge={projectsIntro.eyebrow}
          badgeDotClass="bg-accent-projects"
          title={
            <>
              {" "}
              Real{" "}
              <span className="text-accent-projects font-black">
                projects
              </span>{" "}
              built for real users.{" "}
            </>
          }
          titleId="projects-title"
        >
          {" "}
          <p className="text-inherit"> {projectsIntro.description} </p>{" "}
        </SectionHeader>{" "}
        <div className="mt-24 md:mt-32 lg:mt-[160px] flex flex-col gap-32 lg:gap-[160px]">
          {" "}
          {caseStudies.map((project) => (
            <ProjectCaseStudy key={project.id} project={project} />
          ))}{" "}
        </div>{" "}
      </Container>{" "}
    </section>
  );
}
