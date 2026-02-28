import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import TopSellingSection from "./TopSellingSection";
import { Link } from "react-router-dom";

function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    setCategories([
      { title: "Electronics", emoji: "💻", color: "bg-blue-200" },
      { title: "Clothing", emoji: "👕", color: "bg-indigo-200" },
      { title: "Books", emoji: "📚", color: "bg-yellow-200" },
      { title: "Home & Kitchen", emoji: "🏠", color: "bg-rose-200" },
      { title: "Beauty", emoji: "💄", color: "bg-pink-200" },
      { title: "Sports", emoji: "⚽", color: "bg-green-200" },
      { title: "Toys", emoji: "🧸", color: "bg-orange-200" },
      { title: "Groceries", emoji: "🛒", color: "bg-lime-200" },
      { title: "Automotive", emoji: "🚗", color: "bg-gray-200" },
      { title: "Birthday Gifts", emoji: "🎂", color: "bg-red-200" },
      { title: "Personalized", emoji: "🖋️", color: "bg-purple-200" },
      { title: "Surprise Boxes", emoji: "📦", color: "bg-teal-200" },
      { title: "Other", emoji: "✨", color: "bg-cyan-200" },
    ]);
  }, []);

  // ✅ Bubble animation container
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  // ✅ Individual bubble animation
  const bubbleVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 50 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 120 } },
  };

  return (
    <div className="bg-gradient-to-b from-red-100 to-white min-h-screen px-4 py-16 select-none">
      
      {/* 🏠 Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold text-red-600 drop-shadow">
          Welcome to <span className="text-gray-900">SR Collection 🎁</span>
        </h1>
        <p className="text-gray-700 mt-4 text-lg md:text-xl">
          Unique gifts for every mood, moment & memory.
        </p>
        <motion.div whileHover={{ scale: 1.05 }} className="mt-6 inline-block">
          <Link
            to="/shop"
            className="px-6 py-3 bg-red-600 text-white rounded-full shadow-lg hover:bg-red-700 transition duration-300 inline-block"
          >
            Shop Now
          </Link>
        </motion.div>
      </motion.div>

      {/* 🟢 Bubble Categories */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-10 text-center">
          Explore Our Categories
        </h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-wrap justify-center gap-8"
        >
          {categories.map((item, i) => (
            <motion.div
              key={i}
              variants={bubbleVariants}
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className={`w-32 h-32 md:w-36 md:h-36 flex flex-col items-center justify-center rounded-full shadow-lg ${item.color} cursor-pointer`}
            >
              <div className="text-4xl">{item.emoji}</div>
              <h3 className="text-sm font-semibold text-gray-800 mt-2 text-center">
                {item.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 💥 Promotional Banner */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-20 bg-gradient-to-r from-red-500 to-red-700 text-white text-center py-10 px-6 rounded-2xl shadow-xl"
      >
        <h2 className="text-3xl font-bold mb-2">🎉 Limited Time Offer!</h2>
        <p className="text-lg">
          Get 20% off on your first order. Use code:{" "}
          <strong>WELCOME20</strong>
        </p>
      </motion.div>

      {/* 🔝 Top Selling Products */}
      <div className="mt-20">
        <TopSellingSection />
      </div>
    </div>
  );
}

export default Home;
