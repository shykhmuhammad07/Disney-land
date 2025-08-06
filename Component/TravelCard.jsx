import React from 'react';
import { motion } from 'framer-motion';

const TravelCard = ({ 
  image, 
  name, 
  description, 
  price, 
  duration = '7 days', 
  rating = 4.5,
  onClick 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
      }}
      viewport={{ once: true, margin: "0px 0px -100px 0px" }}
      transition={{ 
        type: "spring",
        stiffness: 300,
        damping: 15,
        hover: { duration: 0.3 }
      }}
      className="relative w-full max-w-sm rounded-2xl overflow-hidden cursor-pointer bg-white shadow-md hover:shadow-xl transition-shadow duration-300"
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`View ${name} travel package`}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      {/* Image Container with Loading State */}
      <div className="relative h-64 w-full overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/400x300?text=Travel+Image';
          }}
        />
        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center shadow-sm">
          <svg className="w-4 h-4 text-amber-400 fill-current mr-1" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs font-medium text-gray-800">{rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1">{name}</h3>
            <p className="text-sm text-gray-500 mb-3 line-clamp-2">{description}</p>
          </div>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
            {duration}
          </span>
        </div>

        <div className="flex items-center justify-between mt-4 border-t pt-4">
          <div>
            <p className="text-xs text-gray-500">Starting from</p>
            <p className="text-xl font-bold text-gray-900">
              ${price.toLocaleString()}
              <span className="text-sm font-normal text-gray-500"> / person</span>
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-700 hover:to-blue-600 transition-all duration-200 flex items-center"
          >
            Explore
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round"  strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default TravelCard;