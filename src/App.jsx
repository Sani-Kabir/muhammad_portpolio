// App.jsx
// Mairoba Tech Solutions - React + Tailwind single-file app component
// Replace your project's src/App.jsx (or src/App.js) with this content.

import React from 'react';
import myPhoto from "./assets/my-photo.png";
import inventory1 from "./assets/inventory1.png"
import logo from "./assets/logo.png";

// Social icons (SVG)
const InstagramIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2"
    viewBox="0 0 24 24">
    <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5z"/>
    <circle cx="12" cy="12" r="3"/>
    <circle cx="17" cy="7" r="1"/>
  </svg>
);

const TiktokIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 1c1 3 3 5 6 5v4c-3 0-5-1-6-3v8a7 7 0 11-7-7h2v4a3 3 0 103 3V1z"/>
  </svg>
);

const XIcon = () => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M4 4l16 16M20 4L4 20"/>
  </svg>
);


export default function App() {
  const whatsappLink = `https://wa.me/2347035718207?text=${encodeURIComponent(
    'Hello Muhammad Tech Solutions, I\'m interested in your service . Please contact me.'
  )}`;

  const socialLinks = {
  instagram: "https://instagram.com/_being_skg",
  tiktok: "https://tiktok.com/@being_skg_",
  x: "https://x.com/sanikabirgambo2"
};


  const projects = [
    {
      title: 'Event Management System (EMS)',
      desc: 'Fullstack EMS with registration, notifications, and attendee management. Built with Flask + JS.',
      tags: ['Flask', 'SQLite', 'JavaScript']
    },
    {
      title: 'Inventory Management App',
      desc: 'Ready-to-install inventory app for shops, supermarkets and pharmacies. Customizable and offline-capable.',
      tags: ['React', 'IndexedDB', 'Electron (optional)']
    },
    {
      title: 'Portfolio/Projects Hub',
      desc: 'This portfolio (React + Tailwind). Clean, responsive and animated.',
      tags: ['React', 'Tailwind']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-700 to-blue-500 text-gray-100 antialiased">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img 
           src={logo} 
           alt="Mairoba Tech Solutions Logo" 
           className="w-50 h-20 rounded-lg object-cover"
/>
          <div>
            <h1 className="text-xl font-semibold">Muhammad Tech Solutions</h1>
            <p className="text-sm text-gray-200">Computer Scientist / Web & Mobile Developer</p>
          </div>
        </div>
        <nav className="flex items-center gap-6">
  <a href="#projects" className="text-sm glow-hover">Projects</a>
  <a href="#inventory" className="text-sm glow-hover">Inventory App</a>
  <a href="#contact" className="text-sm glow-hover">Contact</a>
  <a
    href={whatsappLink}
    target="_blank"
    rel="noreferrer"
    className="ml-3 inline-block bg-white/10 px-4 py-2 rounded-lg text-sm font-medium backdrop-blur glow-hover"
  >
    WhatsApp
  </a>
</nav>

      </header>

      <main className="max-w-6xl mx-auto px-6 pb-20">
        {/* Hero */}
       <section className="grid md:grid-cols-2 gap-8 items-center mt-8 fade-in-up">

          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight neon-text">
                    I build software that helps shops run better.
            </h2>

            <p className="mt-4 text-lg text-gray-200 max-w-xl">I’m Sani Kabir Gambo. I create web and mobile apps — including inventory systems you can install in your shop to track stock, sales and customers. Want it installed and customized? I handle delivery & installation.</p>

            <div className="mt-6 flex gap-3">
              <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-block bg-white text-indigo-700 px-5 py-3 rounded-lg font-semibold">Order Inventory App</a>
              <a href="#projects" className="inline-block border border-white/20 px-5 py-3 rounded-lg">See Projects</a>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 max-w-sm">
              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-sm">📱 Android-ready</p>
                <p className="text-xs text-gray-200">Installable on shop devices</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg">
                <p className="text-sm">⚡ Offline-capable</p>
                <p className="text-xs text-gray-200">Works without constant internet</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-md bg-white/5 p-6 rounded-2xl backdrop-blur-lg">
              <div className="h-56 bg-white/6 rounded-lg flex items-center justify-center text-sm"><div className="relative w-80 h-80 rounded-full ring-4 ring-cyan-400/70 shadow-[0_0_25px_#22d3ee] animate-pulse"><img src={myPhoto} className="w-full h-full object-cover rounded-full" /></div></div>
             
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-14">
          <h3 className="text-2xl font-bold">Select Projects</h3>
          <p className="text-gray-200 mt-2">Some highlighted work you can explore or order as a service.</p>

          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => (
              <article key={p.title} className="bg-white/5 p-5 rounded-xl">
                <h4 className="font-semibold text-lg">{p.title}</h4>
                <p className="mt-2 text-sm text-gray-200">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs bg-white/6 px-2 py-1 rounded">{t}</span>
                  ))}
                </div>
                <div className="mt-4 flex justify-center">
                  <a href={whatsappLink} target="_blank" rel="noreferrer" className="text-sm px-3 py-2 bg-white/10 rounded">Order/Enquire</a>
                  
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Inventory App Spotlight */}
        <section id="inventory" className="mt-14 bg-white/3 p-6 rounded-2xl">
          <div className="md:flex gap-6">
            <div className="md:flex-1">
              <h3 className="text-2xl font-bold">Inventory Management App — Ready to Install</h3>
              <p className="mt-3 text-gray-200">I build and deploy inventory systems for small shops, supermarkets, pharmacies and boutiques. The app includes:</p>
              <ul className="mt-3 list-disc list-inside text-gray-200">
                <li>Product & stock tracking</li>
                <li>Sales & receipts</li>
                <li>Low-stock alerts & simple reports</li>
                <li>Offline mode and local backups</li>
                <li>Installation & training at your shop (optional)</li>
              </ul>

              <div className="mt-6 flex gap-3">
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="bg-white text-indigo-700 px-5 py-3 rounded-lg font-semibold">Order & Install</a>
                <a href="#contact" className="px-5 py-3 rounded-lg border border-white/20">Request Demo</a>
              </div>
            </div>

            <div className="md:w-80 md:flex-shrink-0 mt-6 md:mt-0">
              <div className="bg-white/6 p-4 rounded-lg">
                
                <img
                 src={inventory1}
                 alt="Inventory App Screenshot"
                className="w-full h-40 object-cover rounded"
/>
                
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-14">
          <h3 className="text-2xl font-bold">Contact</h3>
          <p className="text-gray-200 mt-2">Ready to get your inventory app installed? Or want a custom web/mobile solution? Send me a message.</p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-block bg-white px-5 py-3 rounded-lg text-indigo-700 font-semibold">Message on WhatsApp</a>
            <a href="mailto:hello@kabirtech.example" className="inline-block border border-white/20 px-5 py-3 rounded-lg">Email: sanikabirgaambo@gmail.com</a>
          </div>



{/* Social Media Section */}
<div className="mt-10 fade-in-up">
  <h4 className="text-xl font-semibold neon-text">Follow Me</h4>
  <p className="text-gray-300 mt-1">Stay connected on social platforms</p>

  <div className="mt-4 flex flex-wrap gap-4">
    
    {/* Instagram */}
    <a
      href={socialLinks.instagram}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 glow-hover"
    >
      <InstagramIcon />
      Instagram
    </a>

    {/* TikTok */}
    <a
      href={socialLinks.tiktok}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 glow-hover"
    >
      <TiktokIcon />
      TikTok
    </a>

    {/* X */}
    <a
      href={socialLinks.x}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-lg hover:bg-white/20 glow-hover"
    >
      <XIcon />
      X (Twitter)
    </a>

  </div>
</div>







          <footer className="mt-8 text-sm text-gray-300">© {new Date().getFullYear()} Mairoba Tech Solutions — Computer Scientist / Web & Mobile Developer</footer>
        </section>
      </main>
    </div>
  );
}
