"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { productsData } from "@/lib/data";

interface Product {
  id: number;
  name: string;
  image: string;
  link: string;
}

const mapProductsDataToProducts = (data: typeof productsData): Product[] => {
  return data.map((item, index) => ({
    id: index,
    name: item.name,
    image: item.photo,
    link: item.link,
  }));
};

const products: Product[] = mapProductsDataToProducts(productsData);

const filterProducts = (category: "hot" | "cheap" | "today") => {
  if (category === "hot") {
    return productsData
      .filter((product) => product.hot)
      .map((item, index) => ({
        id: index,
        name: item.name,
        image: item.photo,
        link: item.link,
      }));
  }
  if (category === "cheap") {
    return productsData
      .filter((product) => product.cheap)
      .map((item, index) => ({
        id: index,
        name: item.name,
        image: item.photo,
        link: item.link,
      }));
  }
  if (category === "today") {
    return productsData
      .filter((product) => product.today)
      .map((item, index) => ({
        id: index,
        name: item.name,
        image: item.photo,
        link: item.link,
      }));
  }
  return [];
};

function ProductSection({ title, products }: { title: string; products: Product[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
    }, 5000); // Slightly longer interval for smoother experience
    return () => clearInterval(timer);
  }, [products.length]);

  const nextProduct = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  const prevProduct = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length);
  };

  return (
    <div className="w-full sm:w-[30%] p-6 mx-2 rounded-lg bg-gradient-to-br from-gray-100 via-white to-gray-300 shadow-lg transform hover:scale-105 transition-transform duration-500">
      <h2 className="text-xl font-semibold text-center mb-4">{title}</h2>
      <div className="relative h-80 overflow-hidden">
        <div className="flex transition-transform duration-500 ease-in-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
          {products.map((product) => (
            <div key={product.id} className="w-full flex-shrink-0 flex flex-col items-center justify-center h-full">
              <div className="flex-grow flex items-center justify-center group">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={120}
                  height={120}
                  className="object-contain max-h-40 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <p className="text-sm text-center mt-3 px-4 line-clamp-2">
                {product.name}
              </p>
            </div>
          ))}
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-1/2 left-0 transform -translate-y-1/2 hover:bg-gray-200"
          onClick={prevProduct}
        >
          <ChevronLeft className="h-6 w-6 text-gray-700" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-1/2 right-0 transform -translate-y-1/2 hover:bg-gray-200"
          onClick={nextProduct}
        >
          <ChevronRight className="h-6 w-6 text-gray-700" />
        </Button>
      </div>
    </div>
  );
}

export default function Component() {
  const hotDeals = filterProducts("hot");
  const bestPrice = filterProducts("cheap");
  const todaysDeals = filterProducts("today");

  return (
    <div className="container mx-auto bg-white rounded-lg p-8 mt-12 shadow-xl">
      <div className="flex flex-wrap justify-center gap-6">
        <ProductSection title="🔥 Hot Deals" products={hotDeals} />
        <ProductSection title="💰 Best Price" products={bestPrice} />
        <ProductSection title="⏳ Today's Deals" products={todaysDeals} />
      </div>
    </div>
  );
}
