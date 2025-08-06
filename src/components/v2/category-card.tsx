"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  name: string;
  index: number;
  image: string;
  setActiveTab: (tab: string) => void;
  tabMapping: Record<string, string>;
}

export default function Component({
  name,
  index,
  image,
  setActiveTab,
  tabMapping,
}: CategoryCardProps) {
  return (
    <motion.div
      key={name}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: index * 0.2 }}
      className="relative bg-white border border-gray-200 rounded-lg overflow-hidden"
    >
      <Card className="h-full shadow">
        <motion.div
          className="relative h-60 w-full overflow-hidden"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative w-full h-full">
            <Image
              src={image}
              alt={name}
              layout="fill"
              objectFit="contain"
              className="rounded-lg py-4"
            />
          </div>
          <div className="absolute inset-0 bg-black bg-opacity-20 hover:bg-opacity-30 transition-opacity duration-300"></div>
        </motion.div>

        <div className="p-6 flex flex-col items-center justify-center text-center">
          <motion.h3
            className="text-lg font-bold uppercase tracking-wide text-gray-800"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {name}
          </motion.h3>
          <Button
            variant="ghost"
            className="text-teal-600 hover:text-teal-800 mt-4 transition-colors duration-200"
            onClick={() => setActiveTab(tabMapping[name])}
          >
            Explore Collection
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
