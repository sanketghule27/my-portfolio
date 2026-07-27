import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative bg-[#050B1A] py-12 border-t border-white/10">
      <div className="container-max px-6 lg:px-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <p className="text-gray-400 text-sm">
            © 2026 Sanket Santosh Ghule. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm">
            Built with React.js, Tailwind CSS & Framer Motion
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
