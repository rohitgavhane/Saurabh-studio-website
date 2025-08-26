import React, { memo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import { Autoplay, Parallax, EffectFade, Pagination } from "swiper/modules";

// Define your Cloudinary configuration and image public IDs
const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";
const CLOUDINARY_TRANSFORMATIONS = "f_auto,q_auto:best,c_fill,w_2560,h_1440";

// List of your image public IDs from Cloudinary (with invalid characters removed)
const imagePublicIds = [
  "SaurabhStudio/p-wend r/ahdfj9scwsqpuohothzu", // Corresponds to sg1.jpg
  "SaurabhStudio/p-wend-u/fyz2dshutttmvbo9scej",
  "SaurabhStudio/p-wend r/ahdfj9scwsqpuohothzu", // Note: This is a duplicate of the first image
];

// Generate the full image URLs
const images = imagePublicIds.map(
  (publicId) =>
    `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${publicId}`
);

function LandscapeCarousel() {
  return (
    <div className="w-full h-screen relative overflow-hidden font-castfeto">
      <Swiper
        modules={[Autoplay, Parallax, EffectFade, Pagination]}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        effect="fade"
        speed={1500}
        parallax={true}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        className="w-full h-full"
      >
        {/* Text Content */}
        <div
          slot="container-start"
          className="absolute top-0 left-0 w-full h-full z-10 flex items-center justify-center"
        >
          <div
            data-swiper-parallax="-300"
            className="text-white text-center px-4"
          >
            <h1 className="text-7xl md:text-6xl font-castfeto tracking-widest drop-shadow-xl transition-all duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)]">
              Capturing Timeless Moments
            </h1>
            <p className="mt-4 text-lg md:text-xl font-light drop-shadow-lg transition-opacity duration-1000 ease-in-out tracking-widest">
              Saurabh Studio – Where Emotions Meet Art.
            </p>
          </div>
        </div>

        {/* Slides */}
        {images.map((img, idx) => (
          <SwiperSlide key={`${img}-${idx}`}> {/* Added index to key for uniqueness */}
            <div className="relative w-full h-screen">
              <div className="absolute inset-0 bg-black opacity-40 z-10" />
              <img
                src={img}
                alt={`Slide ${idx + 1}`}
                className="w-full h-full object-cover object-center"
                data-swiper-parallax="-200"
                data-swiper-parallax-scale="1.1"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default memo(LandscapeCarousel);