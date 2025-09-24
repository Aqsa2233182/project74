export default function Home() {
  return (
    <section className="relative">

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 text-white">
        <img
          src="malik.jpg"
          alt="Hero Image"
          className="w-normal h-98 object-cover brightness-100"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-2xl border-4 border-white p-4 rounded-lg">
            AQSA MALIK
          </h1>
          <p className="text-xl md:text-2xl mb-6 drop-shadow-md">
            Professional Portfolio | Web & Tech Enthusiast
          </p>
          <div className="space-y-2">
            <p className="font-semibold text-lg">📞 03472655194</p>
            <p className="font-semibold text-lg">✉️ aq2655194@gmail.com</p>
          </div>
          <button className="mt-6 bg-gradient-to-r from-yellow-400 via-red-500 to-purple-500 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500">
            Contact Me
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-10 text-gray-800 border-b-4 border-blue-500 inline-block p-2">
          My Skills & Expertise
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105 border-2 border-purple-500">
            <h3 className="text-2xl font-bold mb-2 text-purple-700">Web Development</h3>
            <p className="text-gray-700">Building modern, responsive, and interactive websites.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105 border-2 border-blue-500">
            <h3 className="text-2xl font-bold mb-2 text-blue-700">UI/UX Design</h3>
            <p className="text-gray-700">Designing user-friendly interfaces with eye-catching visuals.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:scale-105 border-2 border-pink-500">
            <h3 className="text-2xl font-bold mb-2 text-pink-700">AI & Automation</h3>
            <p className="text-gray-700">Integrating smart solutions to automate workflows and processes.</p>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-6 text-gray-800 border-b-4 border-pink-500 inline-block p-2">
          Get In Touch
        </h2>
        <p className="text-gray-700 mb-6">
          I’m available for freelance projects, collaborations, and consultancy. Let’s connect!
        </p>
        <button className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500">
          Contact Me
        </button>
      </div>
    </section>
  );
}
