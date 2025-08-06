import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { FaQuoteLeft } from "react-icons/fa";

const TestimonialCard = ({ testimonial }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 15,
        hover: { duration: 0.3 }
      }}
      className="bg-white rounded-xl p-8 max-w-md w-full mx-auto flex flex-col items-center text-center relative overflow-hidden"
      style={{
        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      }}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
      
      <div className="absolute top-4 right-4 text-gray-100 text-6xl z-0">
        <FaQuoteLeft />
      </div>

      {/* Avatar with fancy border */}
      <div className="relative mb-4">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 blur-sm"></div>
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="relative w-20 h-20 rounded-full object-cover border-4 border-white z-10"
        />
      </div>

      {/* Name and role */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-800">{testimonial.name}</h3>
        <p className="text-sm text-gray-500">{testimonial.role}</p>
      </div>

      {/* Rating */}
      <div className="flex justify-center mb-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <FaStar 
            key={index} 
            className={`text-lg ${index < testimonial.rating ? "text-amber-400" : "text-gray-300"}`}
          />
        ))}
      </div>

      {/* Testimonial text */}
      <motion.p 
        className="text-gray-600 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <FaQuoteLeft className="inline-block text-gray-300 mr-2" size={16} />
        {testimonial.message}
        <FaQuoteLeft className="inline-block text-gray-300 ml-2 transform rotate-180" size={16} />
      </motion.p>

      {/* Company logo or verification badge could go here */}
      {testimonial.company && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <img 
            src={testimonial.company.logo} 
            alt={testimonial.company.name} 
            className="h-8 opacity-70"
          />
        </div>
      )}
    </motion.div>
  );
};

export default TestimonialCard;