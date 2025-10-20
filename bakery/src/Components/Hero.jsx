import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[url('https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center h-[80vh] flex items-center justify-center text-center text-white"
    >
      <div className="bg-black/50 absolute inset-0"></div>
      <div className="relative z-10 px-4">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 font-serif">
          Freshly Baked, Just for You
        </h1>
        <p className="text-lg md:text-xl mb-8">
          Handcrafted breads, cakes, and pastries made with love every day.
        </p>
        <a
          href="#menu"
          className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all"
        >
          Explore Our Menu
        </a>
      </div>
    </section>
  );
}
