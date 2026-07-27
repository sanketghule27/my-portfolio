import { useState } from 'react'
import { Link } from 'react-scroll'
import { FaBars, FaTimes } from 'react-icons/fa'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'Home', to: 'home' },
    { label: 'About', to: 'about' },
    { label: 'Skills', to: 'skills' },
    { label: 'Experience', to: 'experience' },
    { label: 'Projects', to: 'projects' },
    { label: 'Gen AI', to: 'gen-ai' },
    { label: 'Education', to: 'education' },
    { label: 'Contact', to: 'contact' },
  ]

  return (
    <nav className="fixed w-full top-0 z-50 bg-glass border-b border-blue-500/20 backdrop-blur-xl">
      <div className="container-max px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-blue-500/20">
            SG
          </div>
          <div>
            <p className="text-sm text-slate-300">Sanket Ghule</p>
          </div>
        </div>

        <div className="hidden md:flex flex-1 justify-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              spy
              smooth
              duration={500}
              className="cursor-pointer text-slate-200 hover:text-blue-400 transition duration-300 text-sm font-medium"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="/resume.pdf"
            download
            className="px-4 py-2 rounded-full border border-slate-600 text-sm text-slate-200 hover:border-blue-400 hover:text-blue-300 transition duration-300"
          >
            Download Resume
          </a>
          <Link
            to="contact"
            smooth
            duration={500}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:scale-[1.02] transition duration-300"
          >
            Hire Me
          </Link>
        </div>

        <button
          className="md:hidden text-2xl text-slate-200"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-blue-500/20">
          <div className="flex flex-col gap-4 p-6">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                spy={true}
                smooth={true}
                duration={500}
                offset={-90}
                onClick={() => setIsOpen(false)}
                className="cursor-pointer hover:text-blue-300 transition duration-300 text-slate-200 text-sm font-medium"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="/resume.pdf"
              download
              className="px-6 py-3 rounded-full border border-slate-600 text-center text-sm text-slate-200 hover:border-blue-400 hover:text-blue-300 transition duration-300"
            >
              Download Resume
            </a>
            <Link
              to="contact"
              smooth={true}
              duration={500}
              offset={-90}
              onClick={() => setIsOpen(false)}
              className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-center cursor-pointer font-semibold text-white"
            >
              Hire Me
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
