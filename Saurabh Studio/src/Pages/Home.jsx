import React from 'react';
import AboutSection from '../Components/AboutSection';
import LandscapeCarousel from '../Components/LandscapeCarousel';
import WeddingGallery from '../Components/WeddingGallery';
import VideoCompo from '../Components/VideoCompo';
import Testimonials from '../Components/Testimonials';
import { Link } from 'react-router-dom';

import Footer from '../Components/Footer';
import ImageCursorTrail from "@/Components/ui/image-cursortrail"; // ✅ Correct import



const CLOUDINARY_CLOUD_NAME = "dv0ah9rip";
const CLOUDINARY_TRANSFORMATIONS = "f_auto,q_auto:best,c_fill,w_2560,h_1440";

// Public IDs from your Cloudinary account
const publicIds = [
  "SaurabhStudio/Gaurav X Roshani/mnglzf3xsyttxe399lnx",
  "SaurabhStudio/Sumit X Mans/uaesftpttem6oavsunld",
  "SaurabhStudio/Rahul X Nikita/ujb8gcwzrywntccjuayr",
  "SaurabhStudio/Gaurav X Roshani/ok0532yxdz0newr1woji",
      "SaurabhStudio/Gaurav X Roshani/ctmnkjznur2lnuoxyyq5",
      "SaurabhStudio/Gaurav X Roshani/qvv3d8wmg3zpmol5s2cj",
      "SaurabhStudio/Gaurav X Roshani/lw6yzi1wgddrmmmvymdz",
      "SaurabhStudio/Gaurav X Roshani/quuxx7tpklxp0wwbwioc",
  "SaurabhStudio/Rahul X Nikita/afbgchup1pepurbkkzro",
  "SaurabhStudio/Kunal X Rutuja/qqyptrz2kqxjqxflg3vf",
  "SaurabhStudio/Kunal X Rutuja/krcwxwb3fn8qpmln5f5e",
  
];

// Build Cloudinary image URLs dynamically
const images = publicIds.map(
  (id) =>
    `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${id}`
);
const bgImagePublicId = "SaurabhStudio/Gaurav X Roshani/mnglzf3xsyttxe399lnx";
const bgImageUrl = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${CLOUDINARY_TRANSFORMATIONS}/${bgImagePublicId}`;
function Home() {
  return (
    <>
     {/* Hero Section with compensated height */}
<div
  className="relative w-full bg-cover bg-center"
  style={{ 
    backgroundImage: `url('${bgImageUrl}')`,
    height: '125vh' // Compensate for 0.8 zoom (100vh ÷ 0.8 = 125vh)
  }}
>
  <div className="relative z-10 flex flex-col items-center justify-center h-full">
    {/* Add your hero content here */}
  </div>
</div>

      {/* Components */}
      <AboutSection />
      <LandscapeCarousel />
      <WeddingGallery />
      <VideoCompo />
      <ImageCursorTrail
        items={images}
        maxNumberOfImages={5}
        distance={25}
        imgClass="w-12 sm:w-42 h-18 sm:h-52" // Increased width and height
        className="w-full min-h-screen rounded-none mb-5"
      >
    <article className="relative z-50 flex flex-col items-center justify-center px-4 py-10 sm:py-20">
      <Link 
        to="/editorials" 
        className="block cursor-pointer transition-transform duration-300 hover:scale-105"
      >
        <button className="text-center text-3xl sm:text-5xl font-semibold tracking-wider leading-snug text-[#b35a00]">
          Editorials
        </button>
      </Link>
    </article>
      </ImageCursorTrail>
      <Testimonials />

    </>
  );
}

export default Home;
