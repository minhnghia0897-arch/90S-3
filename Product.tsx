import React from 'react';
import { Link } from 'react-router-dom';

const discoverySections = [
  { id: 'cleansing', title: 'Cleansing', image: 'https://picsum.photos/seed/cleansing/1600/800', link: '/category/cleansing' },
  { id: 'cream', title: 'Moisturizer', image: 'https://picsum.photos/seed/cream/1600/800', link: '/category/cream' },
  { id: 'sun-protection', title: 'Sun Protection', image: 'https://picsum.photos/seed/sun/1600/800', link: '/category/sun-protection' },
  { id: 'gift', title: 'Quà tặng', image: 'https://picsum.photos/seed/gift/1600/800', link: '/category/gift' },
];

export default function Discovery() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="text-xs tracking-widest uppercase mb-8 text-gray-500">
        <Link to="/" className="hover:text-black">Trang chủ</Link>
      </div>
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-[0.2em] uppercase">Khám phá</h1>
      </div>
      <div className="flex flex-col gap-8">
        {discoverySections.map((section) => (
          <div key={section.id} className="relative w-full h-64 md:h-96 group overflow-hidden bg-gray-100">
            <img src={section.image} alt={section.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/20 flex flex-col justify-center items-center text-white text-center p-8">
              <h2 className="text-3xl md:text-4xl font-bold tracking-[0.2em] uppercase mb-6">{section.title}</h2>
              <Link to={section.link} className="border border-white px-8 py-3 text-xs font-bold tracking-widest uppercase hover:bg-white hover:text-black transition-colors">Khám phá</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
