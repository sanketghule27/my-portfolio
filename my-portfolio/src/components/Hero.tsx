import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaArrowRight,
  FaCode,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 blur-[140px] rounded-full" />
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-violet-500/20 blur-[140px] rounded-full" />
    </div>

      <div className="container-max section-padding grid lg:grid-cols-2 gap-20 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          {/* Badge */}

          {/* <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: .3 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 mb-8"
          >
            <FaCode className="text-blue-400" />
            <span className="text-sm text-blue-300">
              Available for Full Stack .NET Opportunities
            </span>
          </motion.div> */}

          <h2 className="text-gray-400 uppercase tracking-[5px] mb-4">
            Hello, I'm
          </h2>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            Sanket
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-500 bg-clip-text text-transparent">
              Santosh Ghule
            </span>
          </h1>

          <div className="mt-8 text-2xl md:text-3xl font-semibold h-16 text-blue-400">
            <TypeAnimation
              sequence={[
                "Full Stack .NET Developer",
                2000,
                "ASP.NET Core Web API Developer",
                2000,
                "React & Angular Developer",
                2000,
                "SQL Server & REST API Specialist",
                2000,
              ]}
              repeat={Infinity}
            />
          </div>

          <p className="mt-8 text-gray-400 text-lg leading-8 max-w-xl">
            Full Stack .NET Developer with <b>2+ years of experience</b>
            building enterprise web applications using
            <span className="text-white"> ASP.NET Core, React, Angular, SQL Server </span>
            and REST APIs. Passionate about scalable architecture,
            clean code, database optimization, and delivering
            production-ready business solutions.
          </p>

          {/* Tech Stack */}

          <div className="flex flex-wrap gap-3 mt-10">

            {[
              "ASP.NET Core",
              "React",
              "Angular",
              "SQL Server",
              "MySQL",
              "REST API",
              "TypeScript",
              "C#",
            ].map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-full border border-slate-700 text-sm bg-slate-900 hover:border-blue-500 duration-300"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Buttons */}

          <div className="flex flex-wrap gap-5 mt-12">

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: .95 }}
              href="#projects"
              className="flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 font-semibold"
            >
              Explore Projects
              <FaArrowRight />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: .95 }}
              href="/resume.pdf"
              download
              className="flex items-center gap-3 px-8 py-4 rounded-xl border border-blue-500 text-blue-300"
            >
              <FaDownload />
              Download Resume
            </motion.a>

          </div>

          {/* Social */}

          <div className="flex gap-5 mt-12">

            <a
              href="https://github.com/YOUR_GITHUB"
              target="_blank"
              className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center hover:border-blue-500 hover:text-blue-400 duration-300"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/YOUR_LINKEDIN"
              target="_blank"
              className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center hover:border-blue-500 hover:text-blue-400 duration-300"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:sanketghule27@gmail.com"
              className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center hover:border-blue-500 hover:text-blue-400 duration-300"
            >
              <FaEnvelope />
            </a>

          </div>

        </motion.div>

        {/* Right */}

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          className="relative flex justify-center"
        >

          <div className="absolute w-96 h-96 bg-blue-500/20 blur-[120px] rounded-full"></div>

          <motion.img
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 4,
            }}
            src="/Sanket_Photo.jpeg"
            alt="Sanket"
            className="relative w-[370px] rounded-3xl border border-slate-700 shadow-2xl"
          />

          {/* Floating Cards */}

          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute top-10 -left-5 bg-slate-900 border border-slate-700 rounded-xl px-5 py-4"
          >
            <h3 className="text-3xl font-bold text-blue-400">
              2+
            </h3>
            <p className="text-gray-400 text-sm">
              Years Experience
            </p>
          </motion.div>

          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute bottom-10 -right-5 bg-slate-900 border border-slate-700 rounded-xl px-5 py-4"
          >
            <h3 className="text-3xl font-bold text-cyan-400">
              10+
            </h3>
            <p className="text-gray-400 text-sm">
              Enterprise Modules
            </p>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}