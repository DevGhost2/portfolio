function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-gray-950 text-white flex items-center"
    >
      <div className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-6">About Me</h2>

        <p className="text-gray-300 leading-relaxed max-w-3xl">
          I am a BSc (Hons) Software Engineering undergraduate with a strong
          interest in full-stack web development and system design. I enjoy
          building real-world applications using React, Java, and modern web
          technologies.
        </p>

        <p className="text-gray-400 leading-relaxed max-w-3xl mt-4">
          Currently, I am focusing on improving my frontend skills with React
          and Tailwind CSS while planning to integrate Java-based backends using
          REST APIs.
        </p>
      </div>
    </section>
  );
}

export default About;
