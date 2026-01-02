import ProjectCard from "./ProjectCard";

function Projects() {
  const projects = [
    {
      title: "POS System",
      description:
        "Desktop-based POS system with invoice generation, stock management, and customer handling.",
      tech: "Java, Java Swing, MySQL",
      link: "#",
    },
    {
      title: "Electronic Shop Web App",
      description:
        "Full-stack web application for an electronic shop with React frontend and Java backend.",
      tech: "React, Tailwind, Java, GlassFish, MySQL",
      link: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio website to showcase skills and projects.",
      tech: "React, Tailwind CSS",
      link: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-gray-950 text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              tech={project.tech}
              link={project.link}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
