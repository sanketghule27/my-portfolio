import { useState } from 'react'
import { Link } from 'react-scroll'
import { FaBars, FaTimes, FaCode } from 'react-icons/fa'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'Home', to: 'home' },
    { label: 'About', to: 'about' },
    { label: 'Skills', to: 'skills' },
    { label: 'Experience', to: 'experience' },
    { label: 'Projects', to: 'projects' },
    { label: 'Education', to: 'education' },
    { label: 'Contact', to: 'contact' },
  ]

  return (
    <nav className="fixed w-full top-0 z-50 bg-[#060d1a]/85 border-b border-cyan-500/20 backdrop-blur-xl transition-all duration-300">
      <div className="container-max px-6 py-3.5 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="home"
          smooth
          duration={500}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-blue-500 via-cyan-500 to-sky-400 flex items-center justify-center text-sm font-extrabold text-white shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition duration-300">
            SG
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-tight group-hover:text-cyan-400 transition duration-300">Sanket Ghule</p>
            <p className="text-[11px] text-cyan-400 font-medium tracking-wide">Full Stack .NET Developer</p>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex flex-1 justify-center items-center gap-7">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              spy
              smooth
              duration={500}
              offset={-80}
              activeClass="text-cyan-400 font-semibold bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30"
              className="cursor-pointer text-slate-300 hover:text-cyan-400 transition duration-300 text-sm font-medium px-3 py-1 rounded-full"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/Sanket_Ghule_Resume.pdf"
            download
            className="px-4 py-2 rounded-xl border border-slate-700 bg-slate-900 text-xs font-semibold text-slate-300 hover:border-cyan-400 hover:text-white transition duration-300"
          >
            Resume
          </a>
          <Link
            to="contact"
            smooth
            duration={500}
            offset={-80}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-sky-500 text-xs font-bold text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.03] transition duration-300"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Hamburger Menu Icon */}
        <button
          className="lg:hidden text-xl text-slate-200 p-2 rounded-lg bg-slate-900 border border-slate-800"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#060d1a] border-t border-cyan-500/20 shadow-2xl">
          <div className="flex flex-col gap-3 p-6">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                duration={500}
                offset={-80}
                onClick={() => setIsOpen(false)}
                className="cursor-pointer hover:text-cyan-400 transition duration-300 text-slate-200 text-sm font-medium py-1.5"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href="/Sanket_Ghule_Resume.pdf"
                download
                className="px-6 py-2.5 rounded-xl border border-slate-700 bg-slate-900 text-center text-sm font-semibold text-slate-200 hover:border-cyan-400 hover:text-white transition duration-300"
              >
                Download Resume
              </a>
              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-80}
                onClick={() => setIsOpen(false)}
                className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-center cursor-pointer font-bold text-white text-sm shadow-md"
              >
                Hire Me
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

