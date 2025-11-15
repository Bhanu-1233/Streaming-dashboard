'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black/60 backdrop-blur-sm border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-md flex items-center justify-center font-bold">SD</div>
          <span className="text-lg font-semibold">StreamDash</span>
        </Link>

        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/" className="hover:underline">Home</Link>
          <a href="#" className="opacity-70">Browse</a>
          <a href="#" className="opacity-70">My List</a>
        </nav>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md hover:bg-white/5"
            aria-label="menu"
          >
            ☰
          </button>
          <div className="w-8 h-8 rounded-full bg-neutral-700" />
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-black/80 px-4 pb-4">
          <nav className="flex flex-col gap-2">
            <Link href="/">Home</Link>
            <a href="#">Browse</a>
            <a href="#">My List</a>
          </nav>
        </div>
      )}
    </header>
  );
}
