"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4">
        <h1 className="font-bold text-xl">Kacper</h1>
        <ul className="flex space-x-6">
          <li><a href="#about" className="hover:text-blue-500">O mnie</a></li>
          <li><a href="#projects" className="hover:text-blue-500">Projekty</a></li>
          <li><a href="#certificates" className="hover:text-blue-500">Certyfikaty</a></li>
          <li><a href="#contact" className="hover:text-blue-500">Kontakt</a></li>
        </ul>
      </div>
    </nav>
  );
}