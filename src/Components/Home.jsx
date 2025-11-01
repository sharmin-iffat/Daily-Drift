import React from 'react'
import Slider from 'react-slick'
import { homeImage } from '../data'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Home = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };
  return (
    <div>
      <section id="home" className="bg-gradient-to-br from-blue-50 to-blue-100 mt-20">
        <div className="max-w-6xl mx-auto py-12 p-4 ">
        <div className="flex items-center justify-center ">
          <h1 className="text-4xl font-bold mb-5 text-blue-900">Welcome to Daily Drift</h1>
        </div>
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10 mt-10 lg:mt-0 ml-2">
          {/* Left Column: About Blog */}

          <div className="lg:w-3/4  text-center lg:text-left">
            <h2 className="text-4xl font-bold text-blue-800 mb-4">🌿 About Us </h2>
            <p className="text-black leading-relaxed font-serif">
              Welcome to Daily Drift—a destination for the creatively curious and endlessly inspired. More than just a blog, Daily Drift is a thoughtfully crafted space where ideas flow freely across design, technology, lifestyle, and everything in between. Whether you're here to learn something new, discover fresh perspectives, or just enjoy a moment of thoughtful scrolling, this platform is for you.
              Curated with care and fueled by passion, Daily Drift celebrates meaningful content, clean aesthetics, and the quiet power of a well-told story. Dive in and explore the drift—because here, inspiration is always in motion.
              <br />
              

             💬 Found something that resonates? Drop a comment and join the dialogue. Because at Daily Drift, every voice matters—but the story always starts with the read.
             
            </p>
          </div>
          {/* Right Column: Image Slide */}

          <div className=" lg:w-1/2 w-full">
            <Slider {...settings} className="w-full max-w-3xl mt-10">
              {homeImage.map((img, index) => (
                <div key={index} className="aspect-[16/9] overflow-hidden rounded-lg shadow-lg">
                  <img src={img} alt={`Slide ${index + 1}`} className="w-full h-full object-cover rounded-lg shadow-lg " />
                </div>
              ))}
            </Slider>
          </div>
        </div>
        </div>
      </section>
    </div>
  )
}

export default Home

