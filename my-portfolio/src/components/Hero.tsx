import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
  FaCode,
  FaServer,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-gradient-to-b from-[#050b18] via-[#091325] to-[#060d1a]"
    >
      {/* Background Glow Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-600/15 blur-[150px] rounded-full" />
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-cyan-500/15 blur-[150px] rounded-full" />
      </div>

      <div className="container-max section-padding grid lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">

        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* Feature Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-6 backdrop-blur-md"
          >
            <FaServer className="text-cyan-400 text-sm animate-pulse" />
            <span className="text-xs md:text-sm font-medium text-cyan-300">
              Full Stack Developer • 30+ REST APIs Implemented
            </span>
          </motion.div>

          <h2 className="text-gray-400 text-sm md:text-base font-semibold uppercase tracking-[6px] mb-3">
            Hello, I'm
          </h2>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white">
            Sanket
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent">
              Santosh Ghule
            </span>
          </h1>

          <div className="mt-6 text-xl md:text-2xl lg:text-3xl font-semibold h-14 text-cyan-400 flex items-center">
            <TypeAnimation
              sequence={[
                "Full Stack .NET Developer",
                2000,
                "30+ REST APIs Developer",
                2000,
                "ASP.NET Core Web API Expert",
                2000,
                "React.js & Angular Specialist",
                2000,
                "SQL Server & Stored Procedures",
                2000,
              ]}
              repeat={Infinity}
            />
          </div>

          <p className="mt-6 text-gray-300 text-base md:text-lg leading-relaxed max-w-xl">
            Full Stack .NET Developer with <b className="text-cyan-300">2+ years of professional experience</b>. 
            Successfully built <b className="text-white bg-cyan-500/20 px-2 py-0.5 rounded border border-cyan-500/30">30+ production REST APIs</b> and 10+ enterprise modules using 
            <span className="text-white font-medium"> ASP.NET Core, React.js, Angular, SQL Server</span>, and IIS. 
            Specialized in Clean Architecture, database optimization, and high-performance business applications.
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-2.5 mt-8">
            {[
              "30+ REST APIs",
              "ASP.NET Core",
              "React.js",
              "Angular",
              "C#",
              "TypeScript",
              "SQL Server",
              "IIS Deployment",
            ].map((item) => (
              <span
                key={item}
                className="px-3.5 py-1.5 rounded-full border border-slate-700/80 text-xs md:text-sm bg-slate-900/90 text-slate-300 hover:border-cyan-400 hover:text-white transition duration-300 shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="flex items-center gap-3 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-sky-500 font-semibold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition duration-300"
            >
              Explore Projects
              <FaArrowRight />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="/resume.pdf"
              download
              className="flex items-center gap-3 px-7 py-3.5 rounded-xl border border-cyan-500/40 bg-white/[0.03] text-cyan-300 hover:bg-cyan-500/10 hover:border-cyan-400 transition duration-300 backdrop-blur-md"
            >
              <FaDownload />
              Download Resume
            </motion.a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-10">
            <a
              href="https://github.com/sanketghule27"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center text-gray-300 hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300"
            >
              <FaGithub className="text-xl" />
            </a>

            <a
              href="https://linkedin.com/in/sanket-ghule"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center text-gray-300 hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300"
            >
              <FaLinkedin className="text-xl" />
            </a>

            <a
              href="mailto:sanketghule27@gmail.com"
              aria-label="Email Me"
              className="w-11 h-11 rounded-xl bg-slate-900/90 border border-slate-700 flex items-center justify-center text-gray-300 hover:border-cyan-400 hover:text-cyan-400 hover:scale-110 transition duration-300"
            >
              <FaEnvelope className="text-xl" />
            </a>
          </div>

        </motion.div>

        {/* Right Column */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center mt-6 lg:mt-0"
        >
          {/* Decorative Halo */}
          <div className="absolute w-80 h-80 md:w-96 md:h-96 bg-gradient-to-tr from-blue-600/20 to-cyan-400/20 blur-[100px] rounded-full" />

          {/* Profile Photo */}
          <div className="relative p-2 rounded-3xl bg-gradient-to-b from-cyan-500/30 via-blue-500/20 to-transparent border border-white/10 shadow-2xl">
            <motion.img
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
              }}
              src="/Sanket_Photo.jpeg"
              alt="Sanket Santosh Ghule"
              className="w-[300px] md:w-[360px] h-[360px] md:h-[420px] object-cover rounded-2xl border border-slate-700/80 shadow-2xl"
            />
          </div>

          {/* Floating Metric Card 1 (Top Left) */}
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3.5,
              ease: "easeInOut",
            }}
            className="absolute top-4 -left-2 md:-left-6 bg-slate-900/95 border border-cyan-500/30 rounded-2xl px-5 py-3.5 shadow-xl backdrop-blur-xl flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
              <FaCode className="text-lg" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-cyan-400 leading-tight">
                30+
              </h3>
              <p className="text-gray-300 text-xs font-medium">
                REST APIs Built
              </p>
            </div>
          </motion.div>

          {/* Floating Metric Card 2 (Bottom Right) */}
          <motion.div
            animate={{
              y: [0, 8, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "easeInOut",
            }}
            className="absolute bottom-6 -right-2 md:-right-6 bg-slate-900/95 border border-blue-500/30 rounded-2xl px-5 py-3.5 shadow-xl backdrop-blur-xl flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400">
              <FaServer className="text-lg" />
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-blue-400 leading-tight">
                10+
              </h3>
              <p className="text-gray-300 text-xs font-medium">
                Enterprise Modules
              </p>
            </div>
          </motion.div>

          {/* Floating Metric Card 3 (Bottom Left) */}
          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4.5,
              ease: "easeInOut",
            }}
            className="absolute -bottom-4 left-6 bg-slate-900/95 border border-purple-500/30 rounded-2xl px-4 py-2.5 shadow-xl backdrop-blur-xl hidden md:flex items-center gap-2.5"
          >
            <span className="text-2xl font-extrabold text-purple-400">2+</span>
            <span className="text-gray-300 text-xs font-medium leading-tight">Years Professional<br/>Experience</span>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}