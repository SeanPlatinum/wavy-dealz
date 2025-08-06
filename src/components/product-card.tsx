import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface Product {
  name: string;
  photo: string;
  link: string;
}

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.a
      href={product.link}
      rel="noopener noreferrer"
      key={product.name}
      aria-label={`View details for ${product.name}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 120 }}
      className="block h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden rounded-lg shadow-lg transition-all duration-300 transform group hover:shadow-xl hover:scale-[1.02]">
        <div className="relative flex-grow overflow-hidden bg-white">
          <div className="w-full h-48 bg-white rounded-t-md overflow-hidden flex items-center justify-center">
            {!imageError ? (
              <img
                src={product.photo}
                alt={product.name}
                className="max-h-full max-w-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-110 p-4"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="flex items-center justify-center h-full w-full text-gray-500 bg-white">
                <img
                  src="/placeholder-image.png"
                  alt="Placeholder"
                  className="h-24 w-24 object-contain"
                />
              </div>
            )}
          </div>
          <div className="absolute inset-0 transition-opacity duration-300 rounded-t-md group-hover:opacity-70"></div>
        </div>

        <CardContent className="p-4 bg-white flex flex-col">
          <p className="text-gray-800 text-base font-medium text-center group-hover:text-primary transition-colors duration-300 overflow-hidden text-ellipsis">
            <span className="line-clamp-2">{product.name}</span>
          </p>
          <Button
            className="bg-green-600 hover:bg-green-700 text-white transition-colors group mt-2 rounded-full"
          >
            View Product
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </CardContent>
      </Card>
    </motion.a>
  );
}