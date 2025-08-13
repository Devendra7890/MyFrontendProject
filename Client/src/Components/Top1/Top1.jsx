import React, { useEffect, useState } from 'react';
import dev1 from '../../assets/asset/topimg.png';
import dev98 from '../../assets/asset/imm.jpg';
import dev100 from '../../assets/asset/imm5.avif';
import dev101 from '../../assets/asset/imm6.avif';

const Top1 = () => {
  const images = [dev1, dev98, dev100, dev101]; // ⬅️ Add more here anytime
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000); // 🔄 Every 7 seconds

    return () => clearInterval(interval); // 🧹 Cleanup
  }, [images.length]);

  return (
    <section className="w-full bg-white py-8 md:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-gray-200 hover:shadow-xl transition-shadow duration-300">
          <img
            src={images[currentIndex]}
            alt={`Banner ${currentIndex + 1}`}
            className="w-full h-[200px] sm:h-[300px] md:h-[350px] lg:h-[420px] object-cover object-center transition-opacity duration-700"
          />
        </div>
      </div>
    </section>
  );
};

export default Top1;
