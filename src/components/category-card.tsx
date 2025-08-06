"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface CategoryCardProps {
  name: string
  index: number
  image: string
  setActiveTab: (tab: string) => void
  tabMapping: Record<string, string>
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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="relative overflow-hidden rounded-lg shadow-lg"
    >
      <Card className="h-full bg-white">
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
          className="p-4 md:p-6 relative h-auto flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4"
        >
          <div className="z-10 flex-1 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2 md:mb-4">
              {name}
            </h3>
            <Button
              variant="default"
              className="bg-accent hover:bg-accent/90 text-accent-foreground transition-colors group"
              onClick={() => setActiveTab(tabMapping[name])}
            >
              Explore Collection
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
          <motion.div
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ duration: 0.3 }}
            className="relative w-full h-48 md:w-1/2 md:h-full overflow-hidden rounded-lg shadow-xl flex-shrink-0"
            style={{ perspective: "1000px" }}
          >
            <div className="relative w-full" style={{ paddingBottom: '100%' }}>
              <Image
                src={image}
                alt={name}
                layout="fill"
                objectFit="contain"
                className="rounded-lg py-4"
              />
            </div>
          </motion.div>
        </motion.div>
      </Card>
    </motion.div>
  )
}