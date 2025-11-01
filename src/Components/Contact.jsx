import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaRocket } from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    try{
    await emailjs
      .sendForm(
        "service_brelze8", //  EmailJS Service ID
        "template_w4n2y2o", // EmailJS Template ID
        form.current,
        "g3aNbS56m_1Mo4GE6" //  EmailJS Public Key
        
      );   
        setIsSent(true);
        form.current.reset();
        toast.success("Message sent successfully!");     
    }
    catch (error) {
    console.error("EmailJS Error:", error);
    toast.error("Failed to send message. Please try again.");
  }finally {
    setLoading(false);
  }

  };
  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-blue-50 to-blue-100 text-white flex flex-col items-center justify-center pb-3"
    >
      <ToastContainer position="top-center" autoClose={3000} />
      {/* Section Title */}
      <div className="text-center ">
        <h2 className="font-bold text-3xl text-blue-950 mt-8">Contact Us</h2>
        <div className="w-32 h-1 bg-blue-800 mx-auto mt-3 rounded-sm"></div>
        <p className="text-2xl font-semibold mt-2 text-blue-700">
          Stay in Touch – Let’s Build Something Together
        </p>
      </div>
      {/* Contact Form */}
      <div className="bg-gradient-to-br from-gray-950 to-blue-900 w-full max-w-md p-6 mt-8  rounded-lg shadow-md  ">
        <h2 className="text-blue-50 font-semibold text-2xl flex p-5 justify-center">
          Connect With Me <FaRocket className="text-red-700 mt-2 ml-2" />
        </h2>
        <form
          ref={form} 
          onSubmit={sendEmail}
          className="space-y-4 flex flex-col items-center text-black "
        >
          <input
            name="email"
            type="email"
            className="w-full border border-solid p-3 rounded-md"
            placeholder="Your Email"
            required
          />
          <input
            name="name"
            type="text"
            className="w-full border border-solid p-3 rounded-md"
            placeholder="Name"
            required
          />
          <input
            name="subject"
            type="text"
            className="w-full border border-solid p-3 rounded-md"
            placeholder="Subject"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="3"
            required
            className="w-full border border-solid p-3 rounded-md"
          ></textarea>
          {/* Send Button */}
          <button
            type="submit"
            disabled={loading}
            className={`bg-gradient-to-br from-gray-500 to-blue-600 text-white w-full p-3 font-semibold rounded hover:opacity-90 transition ${
              loading
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
