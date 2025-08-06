"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Info, ArrowUpRight } from "lucide-react";

interface Product {
  name: string;
  photo: string;
  link: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
  disableFlip?: boolean;  // New boolean prop to control flipping
}

export default function ProductCard({ product, index, disableFlip = true }: ProductCardProps) {
  const [isFlipped, setIsFlipped] = useState(disableFlip);  // Set isFlipped based on the flag
  const [imageError, setImageError] = useState(false);

  const handleFlip = () => {
    if (!disableFlip) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.01, type: "spring", stiffness: 300 }}
      className="relative w-64 h-96 cursor-pointer"
      style={{
        perspective: "1000px", // Important for 3D effect
      }}
      whileHover={{ scale: 1.05 }} // Hover effect for scaling
      onClick={handleFlip} // Only flips if disableFlip is false
    >
      <div
        className="relative w-full h-full"
        style={{
          transformStyle: "preserve-3d", // Enable 3D space for children
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)", // Flip the card based on state
          transition: "transform 0.6s ease-in-out", // Smooth transition
        }}
      >
        {/* Front of the card */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backfaceVisibility: "hidden", // Hide back side when not flipped
          }}
        >
          <motion.div
            className="h-full w-full rounded-lg p-6 flex flex-col items-center justify-center bg-gray-50 shadow-lg border"
            initial={{ opacity: 1 }} // Ensure it starts visible
            whileHover={{ opacity: 1 }} // Maintain visibility on hover
          >
            <motion.div
              className="w-48 h-48 rounded-xl overflow-hidden bg-white shadow-lg mb-6"
              whileHover={{ scale: 1.1 }} // Zoom in on hover
            >
              {!imageError ? (
                <div className="relative w-full" style={{ paddingBottom: '100%' }}>
                  <Image
                    src={product.photo}
                    alt={product.name}
                    layout="fill"
                    objectFit="contain"
                    className="rounded-lg py-4"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-200">
                  <ShoppingCart className="w-16 h-16 text-gray-400" />
                </div>
              )}
            </motion.div>
            <motion.h3
              className="text-lg font-bold uppercase tracking-wide text-gray-800 text-center mb-2 line-clamp-2 max-w-full"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.02, type: "spring", stiffness: 300 }}
            >
              {product.name.length > 50
                ? `${product.name.slice(0, 50)}...`
                : product.name}
            </motion.h3>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.04 }}
            >
              <Info className="w-6 h-6 text-black" />
            </motion.div>
          </motion.div>
        </div>

        {/* Back of the card */}
        <div
          className="absolute inset-0 w-full h-full border shadow-xl"
          style={{
            backfaceVisibility: "hidden", // Hide front side when flipped
            transform: "rotateY(180deg)", // This makes the back face appear correctly
          }}
        >
          <motion.div
            className="h-full w-full bg-white rounded-lg p-6 flex flex-col items-center justify-between border"
            initial={{ opacity: 1 }} // Ensure it starts visible
            whileHover={{ opacity: 1 }} // Maintain visibility on hover
          >
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.01 }}
              className="text-xl font-bold text-gray-800 text-center mb-4 line-clamp-2 max-w-full"
            >
              {product.name.length > 50
                ? `${product.name.slice(0, 50)}...`
                : product.name}
            </motion.h3>
            <motion.div
              className="w-40 h-40 rounded-xl overflow-hidden bg-white shadow-lg mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.02, type: "spring", stiffness: 500 }}
              whileHover={{ scale: 1.05 }} // Zoom effect on hover
            >
              {!imageError ? (
                <div className="relative w-full" style={{ paddingBottom: '100%' }}>
                  <Image
                    src={product.photo}
                    alt={product.name}
                    layout="fill"
                    objectFit="contain"
                    className="rounded-lg py-4"
                  />
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-200">
                  <ShoppingCart className="w-16 h-16 text-gray-400" />
                </div>
              )}
            </motion.div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.03, type: "spring", stiffness: 500, damping: 30 }}
              whileHover={{ scale: 1.1 }} // Button hover effect
            >
              <Button
                asChild
                className="rounded-full shadow-lg hover:shadow-xl transition-shadow bg-green-600 hover:bg-green-500 text-white"
              >
                <a href={product.link} target="_blank" rel="noopener noreferrer">
                  <ArrowUpRight className="mr-2 h-4 w-4" />
                  View Product
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
