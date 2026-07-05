"use client";

import Image from "next/image";
import { useState } from "react";

export default function Nav() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    return (
        <>
        <nav className="bg-black/80 backdrop-blur-md border-b border-zinc-850 flex justify-between md:justify-around items-center fixed top-0 left-0 w-full px-6 py-2 z-50 fadeInWithMoveReverse">
            <div className="flex items-center">
                <Image
                    src="/logo.jpg"
                    alt="Logo"
                    width={60}
                    height={60}
                    priority
                    className="rounded-full border border-red-500/30 object-cover"
                />
            </div>
            <div className="max-md:hidden">
                <ul className="flex items-center gap-6 md:gap-10 text-white">
                    <li><a href="#" className="hover:text-red-500 transition-colors navStyle text-sm md:text-lg font-oswald uppercase tracking-wide">Inicio</a></li>
                    <li><a href="#sobre-nosotros" className="hover:text-red-500 transition-colors navStyle text-sm md:text-lg font-oswald uppercase tracking-wide">Nosotros</a></li>
                    <li><a href="#servicios" className="hover:text-red-500 transition-colors navStyle text-sm md:text-lg font-oswald uppercase tracking-wide">Clases</a></li>
                    <li><a href="#planes" className="hover:text-red-500 transition-colors navStyle text-sm md:text-lg font-oswald uppercase tracking-wide">Planes</a></li>
                    <li><a href="#contacto" className="hover:text-red-500 transition-colors navStyle text-sm md:text-lg font-oswald uppercase tracking-wide">Contacto</a></li>
                </ul>
            </div>

            <div className="max-md:flex hidden">
                <button onClick={toggleMenu} className="text-white text-4xl focus:outline-none z-50" aria-label="Toggle menu">
                    {isOpen ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"/>
                    </svg>
                    ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
                        <path fill="none" d="M0 0h24v24H0z" />
                        <path fill="currentColor" d="M4 18q-.425 0-.712-.288T3 17t.288-.712T4 16h16q.425 0 .713.288T21 17t-.288.713T20 18zm0-5q-.425 0-.712-.288T3 12t.288-.712T4 11h16q.425 0 .713.288T21 12t-.288.713T20 13zm0-5q-.425 0-.712-.288T3 7t.288-.712T4 6h16q.425 0 .713.288T21 7t-.288.713T20 8z" />
                    </svg>
                    )}
                </button>
            </div>
        </nav>

        <div
            className={`fixed top-0 left-0 w-full h-screen bg-black/95 backdrop-blur-lg z-40 flex flex-col justify-center items-center transition-all duration-300 md:hidden ${
                isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
        >
            <ul className="flex flex-col items-center gap-8 text-white text-2xl font-oswald uppercase tracking-wider">
                <li><a href="#" onClick={closeMenu} className="hover:text-red-500 transition-colors">Inicio</a></li>
                <li><a href="#sobre-nosotros" onClick={closeMenu} className="hover:text-red-500 transition-colors">Nosotros</a></li>
                <li><a href="#servicios" onClick={closeMenu} className="hover:text-red-500 transition-colors">Clases</a></li>
                <li><a href="#planes" onClick={closeMenu} className="hover:text-red-500 transition-colors">Planes</a></li>
                <li><a href="#contacto" onClick={closeMenu} className="hover:text-red-500 transition-colors">Contacto</a></li>
            </ul>
        </div>
        </>
    )
}