import React from "react";

export default function AboutUs() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <img
          src="https://images.unsplash.com/photo-1605478058963-251dc6bca6f6?auto=format&fit=crop&w=800&q=80"
          alt="Bakery"
          className="rounded-2xl shadow-lg w-full md:w-1/2"
        />
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold text-gray-800 mb-6 font-serif">
            About The Sweet Loaf
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            The Sweet Loaf began with a simple passion — creating baked goods
            that taste like home. From the first loaf to the last crumb, we
            believe every bite should be an experience of warmth, comfort, and
            happiness.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We use only the finest ingredients and traditional techniques to
            craft breads, cakes, and pastries that bring people together. Visit
            us and taste the difference love makes.
          </p>
        </div>
      </div>
    </section>
  );
}
