function ProjectCard({ title, description, tech, link }) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 hover:scale-105 transition">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>

      <p className="text-gray-400 text-sm mb-4">{description}</p>

      <p className="text-xs text-gray-500 mb-4">
        <span className="font-semibold text-gray-300">Tech:</span> {tech}
      </p>

      {link && (
        <a
          href={link}
          target="_blank"
          className="text-blue-400 text-sm hover:underline"
        >
          View Project →
        </a>
      )}
    </div>
  );
}

export default ProjectCard;
