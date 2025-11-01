import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
const Footer = () => {
  return (
    <>
      <footer className="flex flex-col items-center justify-center  bg-[#1a2238] text-white py-10">
        <div className="flex flex-wrap justify-center gap-4 mb-6 ">
          <div className=" p-3 w-full sm:w-1/2 lg:w-1/4">
            <h2 className="font-semibold text-xl text-center ">About</h2>
            <p>
              A cozy corner for curious minds—where creativity, insight, and
              inspiration meet. From design tips to personal reflections, every
              post is crafted to spark thought and connection.
            </p>
          </div>
        
          <div className=" p-3 w-full sm:w-1/2 lg:w-1/4">
            <h2 className="font-semibold text-xl text-center">Follow Us</h2>
            <div className="flex justify-center gap-4 text-2xl p-4">
              {[
                {
                  icon: <FaInstagram />,
                  link: "https://github.com/sharmin-iffat",
                },
                {
                  icon: <FaLinkedin />,
                  link: "https://github.com/sharmin-iffat",
                },
                {
                  icon: <FaGithub />,
                  link: "https://github.com/sharmin-iffat",
                },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="font-bold ">@2025 Daily Drift. All rights reserved</div>
      </footer>
    </>
  );
};

export default Footer;
