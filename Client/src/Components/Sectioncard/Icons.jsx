
import React from 'react';
import dev15 from '../../assets/asset/volkswagen_logo.svg';
import dev16 from '../../assets/asset/samsung_logo.svg';
import dev17 from '../../assets/asset/cisco_logo.svg';
import dev18 from '../../assets/asset/vimeo_logo_resized-2.svg';
import dev19 from '../../assets/asset/procter_gamble_logo.svg';
import dev20 from '../../assets/asset/hewlett_packard_enterprise_logo.svg';
import dev21 from '../../assets/asset/citi_logo.svg';
import dev22 from '../../assets/asset/ericsson_logo.svg';

const logos = [dev15, dev16, dev17, dev18, dev19, dev20, dev21, dev22];

function Icons() {
  return (
    <div className="py-1 bg-gray-50 ">
      <div className="max-w-screen-xl mx-auto px-5"> 
        <h4 className="text-center text-lg font-semibold text-gray-800 mb-6">
          Trusted by over 16,000 companies and millions of learners around the world
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-6 items-center justify-center">
          {logos.map((logo, idx) => (
            <img key={idx} src={logo} alt={`logo-${idx}`} className="h-10 mx-auto grayscale hover:grayscale-0 transition duration-300" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Icons;
