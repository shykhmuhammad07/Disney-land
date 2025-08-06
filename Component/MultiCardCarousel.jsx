import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const MultiCardCarousel = ({ 
  items = [], 
  visibleCards = 3,
  autoRotate = false, 
  rotateInterval = 5000,
  showControls = true,
  showDots = true,
  cardWidth = 280,
  cardHeight = 380,
  gap = 20
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const carouselRef = useRef(null);

  // Validate props
  if (!Array.isArray(items) || items.length === 0) {
    console.error("MultiCardCarousel: 'items' prop must be a non-empty array");
    return <div className="text-center p-8 text-red-500">No items to display</div>;
  }

  if (visibleCards > items.length) {
    visibleCards = items.length;
  }

  // Calculate the total width needed for the carousel
  const totalWidth = (cardWidth + gap) * items.length - gap;
  const visibleWidth = (cardWidth + gap) * visibleCards - gap;

  // Auto-rotation effect
  useEffect(() => {
    if (!autoRotate || isHovering || isDragging) return;
    
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => 
        (prev + 1) % (items.length - visibleCards + 1)
      );
    }, rotateInterval);

    return () => clearInterval(interval);
  }, [items.length, autoRotate, rotateInterval, isHovering, isDragging, visibleCards]);

  const nextSlide = () => {
    if (currentIndex >= items.length - visibleCards) return;
    setDirection(1);
    setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (currentIndex <= 0) return;
    setDirection(-1);
    setCurrentIndex((prev) => prev - 1);
  };

  const goToSlide = (index) => {
    if (index < 0 || index > items.length - visibleCards) return;
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const handleDragEnd = (event, info) => {
    setIsDragging(false);
    if (info.offset.x > 50) {
      prevSlide();
    } else if (info.offset.x < -50) {
      nextSlide();
    }
  };

  // Calculate the transform needed to show the current cards
  const getTransform = () => {
    return -currentIndex * (cardWidth + gap);
  };

  // Handle image error
  const handleImageError = (e) => {
    e.target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="200" viewBox="0 0 300 200"%3E%3Crect fill="%23dddddd" width="300" height="200"/%3E%3Ctext fill="%23666666" font-family="sans-serif" font-size="16" dy=".35em" text-anchor="middle" x="150" y="100"%3EImage Not Found%3C/text%3E%3C/svg%3E';
    e.target.onerror = null; // prevent infinite loop if the fallback also fails
  };

  return (
    <div 
      className="relative w-full overflow-hidden py-8"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 opacity-30 -z-10"></div>
      
      {/* Main Carousel Container */}
      <div 
        className="relative mx-auto"
        style={{ 
          width: `${visibleWidth}px`,
          overflow: 'hidden'
        }}
      >
        <motion.div
          ref={carouselRef}
          className="flex"
          style={{
            width: `${totalWidth}px`,
            x: getTransform(),
          }}
          drag="x"
          dragConstraints={{ left: -totalWidth + visibleWidth, right: 0 }}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={handleDragEnd}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {items.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0"
              style={{
                width: `${cardWidth}px`,
                height: `${cardHeight}px`,
                marginRight: `${gap}px`
              }}
            >
              <motion.div 
                className="w-full h-full rounded-xl shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                {/* Card Image with Gradient Overlay */}
                <div className="relative h-1/2 overflow-hidden group">
                  <img
                    src={item.image}
                    alt={item.title || 'Carousel item'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={handleImageError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
                
                {/* Card Content with Gradient Background */}
                <div className={`p-6 flex-1 flex flex-col ${item.bgColor || 'bg-gradient-to-br from-white to-gray-50'}`}>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">
                    {item.title || 'Untitled'}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-1">
                    {item.description || ''}
                  </p>
                  {item.button && (
                    <button className="mt-auto px-4 py-2 bg-gradient-to-r from-amber-400 to-orange-300 text-white rounded-lg font-medium hover:from-amber-600 hover:to-orange-700 transition-all self-start shadow-md hover:shadow-lg">
                      {item.button}
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Navigation Controls */}
      {showControls && items.length > visibleCards && (
        <>
          <button
            onClick={prevSlide}
            disabled={currentIndex <= 0}
            className={`absolute left-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-amber-300 to-orange-300 shadow-md text-white p-3 rounded-full z-10 hover:from-amber-600 hover:to-orange-700 transition-all ${currentIndex <= 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
            aria-label="Previous slide"
          >
            <FaChevronLeft size={18} />
          </button>
          <button
            onClick={nextSlide}
            disabled={currentIndex >= items.length - visibleCards}
            className={`absolute right-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-amber-500 to-orange-300 shadow-md text-white p-3 rounded-full z-10 hover:from-amber-600 hover:to-orange-700 transition-all ${currentIndex >= items.length - visibleCards ? 'opacity-50 cursor-not-allowed' : ''}`}
            aria-label="Next slide"
          >
            <FaChevronRight size={18} />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {showDots && items.length > visibleCards && (
        <div className="absolute bottom-0 left-0 right-0 flex justify-center space-x-2 z-10 py-4">
          {Array.from({ length: items.length - visibleCards + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? 'bg-gradient-to-r from-amber-500 to-orange-300 w-6' : 'bg-gray-300 hover:bg-gray-400'}`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MultiCardCarousel;