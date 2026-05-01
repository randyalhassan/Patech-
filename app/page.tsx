"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Page() {
  const [open, setOpen] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#050B18] text-white overflow-hidden">

      {/* Ambient background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />
      </div>

      {/* NAV */}
      <header className="relative z-10 flex justify-between items-center px-8 py-6">
        <h1 className="text-xl font-bold tracking-widest">PaTech</h1>
        <nav className="hidden md:flex gap-8 text-sm text-white/70">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center h-[90vh] px-6">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold leading-tight"
        >
          Powering Intelligence
          <br /> Through Automation
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-white/60 max-w-2xl"
        >
          AI • Automation • Cloud • Cybersecurity • Digital Transformation
          engineered for the next generation of enterprises.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex gap-4"
        >
          <a
            href="#services"
            className="px-6 py-3 rounded-xl bg-cyan-400 text-black font-semibold hover:scale-105 transition"
          >
            Explore Solutions
          </a>

          <button
            onClick={() => setOpen(true)}
            className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
          >
            Talk to Pa 🤖
          </button>
        </motion.div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative z-10 px-8 py-24">
        <h2 className="text-3xl font-bold text-center mb-12">Core Solutions</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            ["AI & Intelligent Automation", "Smart systems that automate complex workflows."],
            ["Cloud & DevOps", "Scalable infrastructure built for speed and reliability."],
            ["Cybersecurity", "Zero-trust security architecture for modern threats."],
            ["RPA Systems", "Robotic process automation for enterprise efficiency."],
            ["Software Engineering", "Custom platforms and digital products."],
            ["Digital Transformation", "End-to-end modernization strategies."]
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl"
            >
              <h3 className="font-semibold mb-2">{item[0]}</h3>
              <p className="text-sm text-white/60">{item[1]}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative z-10 px-8 py-24 text-center">
        <h2 className="text-3xl font-bold">Why PaTech</h2>
        <p className="mt-4 text-white/60 max-w-2xl mx-auto">
          We combine artificial intelligence, automation, and engineering excellence
          to help organizations operate smarter, faster, and more securely.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative z-10 px-8 py-24 text-center">
        <h2 className="text-3xl font-bold">Let’s Build Together</h2>
        <p className="mt-3 text-white/60">Reach out and transform your business.</p>

        <div className="mt-6 flex flex-col items-center gap-3">
          <input
            placeholder="Enter your email"
            className="p-3 rounded-xl text-black w-72"
          />
          <button className="px-6 py-3 bg-cyan-400 text-black rounded-xl hover:scale-105 transition">
            Send Message
          </button>
        </div>
      </section>

      {/* AI BOT */}
      {open && (
        <div className="fixed bottom-6 right-6 w-80 bg-[#0B1220] border border-white/10 rounded-2xl p-4 z-50">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-semibold">Pa AI 🤖</h3>
            <button onClick={() => setOpen(false)}>✕</button>
          </div>

          <p className="text-sm text-white/60">
            Hi Randy 👋 I can guide you through PaTech services.
          </p>
        </div>
      )}

    </main>
  );
}
