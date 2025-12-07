import { useState } from "react";

const SidebarMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="absolute top-0 left-0">
      {/* Botão hamburger */}
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 m-2 bg-blue-500 text-white rounded cursor-pointer"
      >
        ☰
      </button>

      {/* Overlay (fundo escuro) */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)} // fecha ao clicar fora
      ></div>

      {/* Menu lateral */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setIsOpen(false)}
          className="p-2 m-2 bg-red-500 text-white rounded cursor-pointer"
        >
          ✕
        </button>
        <nav className="p-4">
          <ul className="space-y-2">
            <li><a href="#" className="block p-2 text-black hover:bg-gray-400">Home</a></li>
            <li><a href="#" className="block p-2 text-black hover:bg-gray-400">About</a></li>
            <li><a href="#" className="block p-2 text-black hover:bg-gray-400">Contact</a></li>
          </ul>
        </nav>
      </div>
    </div>
  );
};

export default SidebarMenu;
