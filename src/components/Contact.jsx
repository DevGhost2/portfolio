import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
    alert("Message submitted (backend will be added later)");
  }

  return (
    <section
      id="contact"
      className="min-h-screen bg-gray-900 text-white flex items-center"
    >
      <div className="max-w-4xl mx-auto px-6 py-20 w-full">
        <h2 className="text-3xl font-bold mb-8">Contact Me</h2>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 p-6 rounded-lg space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 rounded bg-gray-900 text-white outline-none"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded bg-gray-900 text-white outline-none"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 rounded bg-gray-900 text-white outline-none"
            required
          ></textarea>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-2 rounded font-semibold"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
