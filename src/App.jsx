import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../Component/Navbar";
import TravelCard from "../Component/TravelCard";
import TestimonialCard from "../Component/Testimonial";
import MultiCardCarousel from "../Component/MultiCardCarousel";

const LandingPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [hoveredCard, setHoveredCard] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [showAllDestinations, setShowAllDestinations] = useState(false);

  // Background images with travel themes
  const countryImages = [
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21", // Safari
    "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e", // Airport
    "https://images.unsplash.com/photo-1470114716159-e389f8712fda", // Beach sunset
    "https://images.unsplash.com/photo-1483729558449-99ef09a8c325", // Mountains
    "https://images.unsplash.com/photo-1499678329028-101435549a4e", // City skyline
  ];

  // Featured destinations with orange gradient accents
  const destinations = [
    {
      id: 1,
      name: "Swiss Alps",
      bg: "bg-gradient-to-br from-orange-50 to-amber-100",
      icon: "⛷️",
      description: "Majestic peaks and ski adventures",
      highlight: "from $1,299",
    },
    {
      id: 2,
      name: "Santorini",
      bg: "bg-gradient-to-br from-amber-50 to-orange-100",
      icon: "🌅",
      description: "Sunset views and white buildings",
      highlight: "from $999",
    },
    {
      id: 3,
      name: "Bali",
      bg: "bg-gradient-to-br from-orange-50 to-red-100",
      icon: "🏝️",
      description: "Tropical paradise with lush greenery",
      highlight: "from $799",
    },
  ];

  // Travel packages with orange accent colors
  const travelCards = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      name: "Bali, Indonesia",
      description: "Tropical paradise with lush greenery and serene beaches.",
      price: 799,
      duration: "5 days",
      rating: 4.8,
      tags: ["Beach", "Cultural"],
      highlightColor: "bg-orange-500",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
      name: "Kyoto, Japan",
      description: "Temples, cherry blossoms, and peaceful traditions.",
      price: 950,
      duration: "7 days",
      rating: 4.7,
      tags: ["Cultural", "Historic"],
      highlightColor: "bg-amber-500",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1549640376-81a9c62004d7",
      name: "Paris, France",
      description: "The city of lights, love, and iconic landmarks.",
      price: 1200,
      duration: "6 days",
      rating: 4.6,
      tags: ["City", "Romantic"],
      highlightColor: "bg-orange-400",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25",
      name: "New York, USA",
      description: "The city that never sleeps with endless attractions.",
      price: 1100,
      duration: "4 days",
      rating: 4.5,
      tags: ["City", "Shopping"],
      highlightColor: "bg-amber-400",
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
      name: "Sydney, Australia",
      description: "Stunning harbor, beaches, and vibrant city life.",
      price: 1350,
      duration: "8 days",
      rating: 4.9,
      tags: ["Beach", "City"],
      highlightColor: "bg-orange-500",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be",
      name: "Swiss Alps",
      description: "Majestic mountains and picturesque landscapes.",
      price: 1500,
      duration: "7 days",
      rating: 4.8,
      tags: ["Mountains", "Adventure"],
      highlightColor: "bg-amber-500",
    },
    {
      id: 7,
      image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a",
      name: "Santorini, Greece",
      description: "White-washed buildings and breathtaking sunsets.",
      price: 1300,
      duration: "5 days",
      rating: 4.9,
      tags: ["Beach", "Romantic"],
      highlightColor: "bg-orange-400",
    },
    {
      id: 8,
      image: "https://images.unsplash.com/photo-1551632811-561732d1e306",
      name: "Banff, Canada",
      description: "Crystal lakes and stunning mountain ranges.",
      price: 1600,
      duration: "8 days",
      rating: 4.7,
      tags: ["Mountains", "Nature"],
      highlightColor: "bg-amber-400",
    },
  ];

  // Testimonials with orange accents
  const testimonials = [
    {
      id: 1,
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      name: "Sarah Johnson",
      role: "Travel Enthusiast",
      message:
        "The trip to Bali organized by this team was absolutely magical! Every detail was taken care of, and we had the most relaxing vacation. Will definitely book with them again!",
      rating: 5,
      highlightColor: "text-amber-500",
    },
    {
      id: 2,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      name: "Michael Chen",
      role: "Adventure Seeker",
      message:
        "As someone who's picky about travel agencies, I was blown away by their service. The Swiss Alps tour exceeded all my expectations. Professional guides and breathtaking views!",
      rating: 5,
      highlightColor: "text-orange-500",
    },
    {
      id: 3,
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      name: "Emma Rodriguez",
      role: "Frequent Traveler",
      message:
        "I've traveled with many companies, but none compare to the personalized experience I had in Santorini. They made our honeymoon truly special and unforgettable.",
      rating: 4,
      highlightColor: "text-amber-500",
    },
  ];

  // Carousel items with orange themes
  const carouselItems = [
    {
      image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e",
      title: "Mountain Escapes",
      description: "Experience breathtaking mountain vistas",
      button: "Explore",
      bgColor: "bg-gradient-to-br from-amber-500 to-orange-600",
    },
    {
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      title: "Tropical Getaways",
      description: "Relax on pristine beaches",
      button: "Discover",
      bgColor: "bg-gradient-to-br from-orange-500 to-amber-600",
    },
    {
      image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
      title: "Cultural Journeys",
      description: "Immerse in rich traditions",
      button: "Learn More",
      bgColor: "bg-gradient-to-br from-amber-400 to-orange-500",
    },
    {
      image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25",
      title: "Urban Adventures",
      description: "Explore vibrant city life",
      button: "Explore",
      bgColor: "bg-gradient-to-br from-orange-400 to-amber-500",
    },
    {
      image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a",
      title: "Luxury Retreats",
      description: "Indulge in premium experiences",
      button: "Discover",
      bgColor: "bg-gradient-to-br from-amber-500 to-orange-600",
    },
  ];

  // Why Choose Us features with background images
  const features = [
    {
      icon: "✈️",
      title: "Best Flights",
      description:
        "Access to the best flight deals with flexible booking options.",
      bgImage: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
    },
    {
      icon: "🏨",
      title: "Luxury Stays",
      description: "Curated selection of premium accommodations worldwide.",
      bgImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    },
    {
      icon: "🛡️",
      title: "Travel Insurance",
      description:
        "Comprehensive coverage for your peace of mind during travels.",
      bgImage: "https://images.unsplash.com/photo-1551523711-9619e5fbdff3",
    },
    {
      icon: "🗺️",
      title: "Local Experts",
      description: "Knowledgeable guides for authentic experiences.",
      bgImage: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
    },
    {
      icon: "💰",
      title: "Best Prices",
      description: "Price match guarantee on all our packages.",
      bgImage: "https://images.unsplash.com/photo-1604594849809-dfedbc827105",
    },
    {
      icon: "📱",
      title: "Mobile App",
      description: "Manage your trip on the go with our dedicated app.",
      bgImage: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c",
    },
  ];

  // New travel type carousel
  const travelTypes = [
    {
      icon: "🏖️",
      title: "Beach Vacations",
      description: "Relax on the world's most beautiful beaches",
      color: "bg-amber-400",
    },
    {
      icon: "⛰️",
      title: "Mountain Adventures",
      description: "Hike through breathtaking mountain landscapes",
      color: "bg-orange-500",
    },
    {
      icon: "🏙️",
      title: "City Breaks",
      description: "Explore vibrant urban destinations",
      color: "bg-amber-500",
    },
    {
      icon: "🏛️",
      title: "Cultural Tours",
      description: "Immerse yourself in rich histories",
      color: "bg-orange-400",
    },
    {
      icon: "🚢",
      title: "Cruise Holidays",
      description: "Sail to multiple destinations in luxury",
      color: "bg-amber-400",
    },
    {
      icon: "🍽️",
      title: "Food & Wine",
      description: "Culinary journeys for food lovers",
      color: "bg-orange-500",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % countryImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredDestinations = travelCards.filter((card) =>
    card.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const visibleDestinations = showAllDestinations
    ? filteredDestinations
    : filteredDestinations.slice(0, 6);

  return (
    <div className="relative bg-orange-50 font-sans">
      {/* Hero Section */}
      <div className="relative min-h-screen overflow-hidden">
        {/* Background Carousel */}
        <div className="absolute inset-0 z-0">
          <div
            className="flex h-full transition-transform duration-1000 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {countryImages.map((img, index) => (
              <div key={index} className="min-w-full h-full">
                <img
                  src={img}
                  alt={`Travel Destination ${index + 1}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      "https://via.placeholder.com/2000x1200?text=Travel+Image";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
            ))}
          </div>
        </div>

        <Navbar scrolled={scrolled} />

        {/* Main Content */}
        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between min-h-screen pt-32 lg:pt-20 px-4 relative z-10">
          {/* Text Content */}
          <motion.div
            className="lg:w-1/2 text-center lg:text-left mb-16 lg:mb-0"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="text-amber-300 text-lg md:text-xl tracking-widest uppercase mb-4 font-mono"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Discover the World
            </motion.h2>

            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-serif"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1.2,
                delay: 0.5,
                ease: [0.2, 0.65, 0.3, 0.9],
              }}
            >
              <span className="text-amber-200">Extraordinary</span>
              <br />
              Travel Experiences
            </motion.h1>

            <motion.p
              className="text-white text-opacity-90 text-lg max-w-lg mx-auto lg:mx-0 mb-8 font-sans"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              Explore breathtaking destinations with our curated travel
              experiences. Adventure awaits in every corner of the world.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-sans">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
                Explore Tours
              </button>
              <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-amber-700 hover:bg-opacity-10 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-sans">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
                Watch Video
              </button>
            </motion.div>
          </motion.div>

          {/* Destination Cards */}
          <motion.div
            className="lg:w-1/2 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
          >
            {destinations.map((destination) => (
              <motion.div
                key={destination.id}
                className={`${destination.bg} rounded-2xl p-6 shadow-xl cursor-pointer relative overflow-hidden backdrop-blur-sm bg-opacity-80 border border-white/20`}
                whileHover={{ y: -15 }}
                onHoverStart={() => setHoveredCard(destination.id)}
                onHoverEnd={() => setHoveredCard(null)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: hoveredCard && hoveredCard !== destination.id ? 10 : 0,
                }}
                transition={{ duration: 0.4 }}
              >
                <div className="text-4xl mb-4">{destination.icon}</div>
                <h3 className="text-xl font-bold text-slate-800 font-serif">
                  {destination.name}
                </h3>
                <p className="text-slate-600 mt-2 text-sm font-sans">
                  {destination.description}
                </p>
                <div className="mt-3 text-sm font-semibold text-amber-700 font-mono">
                  {destination.highlight}
                </div>

                <motion.div
                  className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredCard === destination.id ? 1 : 0 }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-3 z-20">
          {countryImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                currentSlide === index
                  ? "bg-amber-400 w-8"
                  : "bg-white bg-opacity-50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Floating Hot Air Balloon */}
        {/* <motion.div
          className="absolute top-1/4 right-4 md:right-10 z-30 w-20 md:w-32"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 1.5,
            delay: 1.2,
            type: "spring",
            damping: 5,
          }}
        >
          <div className="relative">
            <div className="w-full aspect-square rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg"></div>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-20 md:h-24 bg-slate-800"></div>
            <div className="absolute -bottom-20 md:-bottom-24 left-1/2 transform -translate-x-1/2 w-16 h-16 md:w-20 md:h-20 rounded-lg bg-gradient-to-br from-amber-600 to-orange-700 shadow-md"></div>
          </div>
        </motion.div> */}

        {/* Scroll Down Indicator */}
        <motion.div
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20"
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <div
            className="flex flex-col items-center cursor-pointer"
            onClick={() => {
              document
                .getElementById("destinations")
                .scrollIntoView({ behavior: "smooth" });
            }}
          >
            <p className="text-white text-sm mb-2 font-sans">Scroll Down</p>
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Search Section */}
      <section className="relative z-20 -mt-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="bg-white rounded-xl shadow-2xl p-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center font-serif">
              Find Your Perfect Destination
            </h3>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                  <svg
                    className="w-6 h-6 text-gray-400"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <input
                  type="search"
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="block w-full p-4 pl-12 text-lg text-gray-700 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-300 focus:border-amber-300 transition-all duration-300 font-sans"
                  placeholder="Search your dream destination..."
                />
              </div>
              <button className="px-6 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 font-sans">
                Search
              </button>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-3 mt-4 justify-center">
              {["Beach", "Mountain", "City", "Cultural"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSearchTerm(tag)}
                  className="px-4 py-2 text-sm bg-gray-100 hover:bg-amber-100 text-gray-700 rounded-full transition-colors font-sans"
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Destinations Section */}
      <section id="destinations" className="py-16 px-4 bg-orange-50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-serif">
              Popular Destinations
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto font-sans">
              Explore our most sought-after travel destinations that promise
              unforgettable experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleDestinations.map((dest) => (
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: dest.id * 0.1 }}
                viewport={{ once: true }}
              >
                <TravelCard
                  image={dest.image}
                  name={dest.name}
                  description={dest.description}
                  price={dest.price}
                  duration={dest.duration}
                  rating={dest.rating}
                  tags={dest.tags}
                  highlightColor={dest.highlightColor}
                  onClick={() => alert(`Selected destination: ${dest.name}`)}
                />
              </motion.div>
            ))}
          </div>

          {filteredDestinations.length === 0 && (
            <div className="text-center py-12">
              <h3 className="text-xl text-gray-600 font-sans">
                No destinations found matching your search.
              </h3>
            </div>
          )}

          <div className="text-center mt-12">
            {filteredDestinations.length > 6 && (
              <button
                onClick={() => setShowAllDestinations(!showAllDestinations)}
                className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-lg shadow-lg transition-all duration-300 font-sans"
              >
                {showAllDestinations ? "Show Less" : "View All Destinations"}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Travel Types Carousel */}
      <section className="py-16 bg-orange-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-serif">
              Find Your Travel Style
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto font-sans">
              Discover the perfect type of vacation for your personality
            </p>
          </motion.div>

          <div className="relative">
            <div className="overflow-hidden py-4">
              <motion.div
                className="flex gap-6"
                animate={{
                  x: [-1000, 0, -1000],
                }}
                transition={{
                  duration: 60,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                {[...travelTypes, ...travelTypes].map((type, index) => (
                  <motion.div
                    key={index}
                    className={`${type.color} flex-shrink-0 w-64 p-6 rounded-xl text-white flex flex-col items-center justify-center shadow-lg`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-4xl mb-4">{type.icon}</div>
                    <h3 className="text-xl font-bold mb-2 font-serif">{type.title}</h3>
                    <p className="text-center text-white/90 font-sans">
                      {type.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 px-4 bg-orange-100">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-serif">
              Why Choose Us
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto font-sans">
              We provide exceptional service to make your travel experience
              seamless and memorable.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative rounded-xl overflow-hidden h-64 group"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${feature.bgImage})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                </div>
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-6 text-center">
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2 font-serif">
                    {feature.title}
                  </h3>
                  <p className="text-white/90 font-sans">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Stats Section */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-orange-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "50K+", label: "Happy Travelers" },
              { value: "150+", label: "Destinations" },
              { value: "98%", label: "Satisfaction Rate" },
              { value: "24/7", label: "Support" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 font-serif">
                  {stat.value}
                </div>
                <div className="text-lg font-sans">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-orange-50 py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-2 font-serif">
              What Our Travelers Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto font-sans">
              Hear from travelers who have experienced unforgettable journeys
              with us
            </p>
          </motion.div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cards Carousel */}
      <div className="max-w-7xl mx-auto p-4 mb-16 bg-orange-50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-2 font-serif">
            Travel Inspiration
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto font-sans">
            Discover new destinations and travel experiences
          </p>
        </motion.div>

        <MultiCardCarousel
          items={carouselItems}
          visibleCards={3}
          autoRotate={true}
          cardWidth={300}
          cardHeight={420}
          gap={30}
        />
      </div>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Get Travel Inspiration
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter for exclusive deals, travel tips, and
              destination guides
            </p>

            <div className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-grow p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-300 focus:border-amber-300"
              />
              <button className="px-6 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-semibold rounded-lg transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Wanderlust Travels</h3>
              <p className="text-gray-400">
                Creating unforgettable travel experiences since 2010.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Destinations</h4>
              <ul className="space-y-2 text-gray-400">
                {["Europe", "Asia", "Africa", "Americas", "Oceania"].map(
                  (region) => (
                    <li
                      key={region}
                      className="hover:text-amber-400 transition-colors"
                    >
                      <a href="#">{region}</a>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                {["About Us", "Careers", "Blog", "Press", "Contact"].map(
                  (item) => (
                    <li
                      key={item}
                      className="hover:text-amber-400 transition-colors"
                    >
                      <a href="#">{item}</a>
                    </li>
                  )
                )}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect With Us</h4>
              <div className="flex gap-4 mb-4">
                {["Facebook", "Instagram", "Twitter", "YouTube"].map(
                  (social) => (
                    <a
                      key={social}
                      href="#"
                      className="bg-gray-800 hover:bg-amber-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                    >
                      {social[0]}
                    </a>
                  )
                )}
              </div>
              <p className="text-gray-400">+971 4 2055000</p>
              <p className="text-gray-400">inquiries@altayer-travel.com</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2023 Wanderlust Travels. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
