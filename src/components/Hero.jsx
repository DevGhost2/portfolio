import profileImg from "../assets/images/profile_img.jpg";


function Hero() {
  return (
    <section id="hero" className="h-screen p-16 flex items-center justify-center bg-gray-900 text-white">
      <div className="text-center flex flex-col md:flex-row justify-center items-center gap-24">
        <div className="h-80 w-80 bg-blue-600 rounded-full flex justify-center items-center shadow-blue-400 shadow-xl">
          <img src={profileImg} className="h-72 w-72 bg-cover rounded-full hover:scale-125 transition ease-in-out duration-400" alt="User Image"/>
        </div>
        <div>
          <h1 className="text-4xl md:text-5xl font-bold">
          Suraj Charuka
        </h1>

        <p className="mt-4 text-lg text-gray-300">
          Software Engineering Undergraduate
        </p>

        <p className="mt-2 text-sm text-gray-400">
          React • Java • Full Stack Developer (Aspirant)
        </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
