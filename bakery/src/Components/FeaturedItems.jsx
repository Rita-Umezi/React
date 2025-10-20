import React from "react";

export default function FeaturedItems() {
  const items = [
    {
      name: "Chocolate Fudge Cake",
      image:
        "https://images.unsplash.com/photo-1605478371310-bbc72b00183d?auto=format&fit=crop&w=800&q=80",
      desc: "Rich and moist layers with creamy chocolate frosting.",
    },
    {
      name: "Strawberry Croissant",
      image:
        "https://images.unsplash.com/photo-1565958011705-44e211f59e30?auto=format&fit=crop&w=800&q=80",
      desc: "Flaky, buttery pastry filled with fresh strawberries.",
    },
    {
      name: "Sourdough Bread",
      image:
        "https://images.unsplash.com/photo-1598373182133-7f3a0bca0e5c?auto=format&fit=crop&w=800&q=80",
      desc: "Crispy crust with a soft, tangy interior baked daily.",
    },
  ];

  return (
    <section id="menu" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-12 font-serif">
          Our Favorites
        </h2>
        <div className="grid gap-12 md:grid-cols-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">
                  {item.name}
                </h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
