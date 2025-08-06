"use client"

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { productsData } from '@/lib/data'

interface Product {
  id: number
  name: string
  image: string
  link: string
}

const mapProductsDataToProducts = (data: typeof productsData): Product[] => {
  return data.map((item, index) => ({
    id: index,
    name: item.name,
    image: item.photo,
    link: item.link,
  }))
}

const products: Product[] = mapProductsDataToProducts(productsData)

const filterProducts = (category: 'hot' | 'cheap' | 'today') => {
  if (category === 'hot') {
    return productsData.filter((product) => product.hot).map((item, index) => ({
      id: index,
      name: item.name,
      image: item.photo,
      link: item.link,
    }))
  }
  if (category === 'cheap') {
    return productsData.filter((product) => product.cheap).map((item, index) => ({
      id: index,
      name: item.name,
      image: item.photo,
      link: item.link,
    }))
  }
  if (category === 'today') {
    return productsData.filter((product) => product.today).map((item, index) => ({
      id: index,
      name: item.name,
      image: item.photo,
      link: item.link,
    }))
  }
  return []
}

function ProductSection({ title, products }: { title: string; products: Product[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [products.length])

  const nextProduct = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length)
  }

  const prevProduct = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length)
  }

  return (
    <div className="w-1/3 p-4 mx-1 shadow-lg rounded-md">
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div className="relative h-64"> {/* Set a fixed height for the container */}
        <div className="overflow-hidden h-full">
          <div
            className="flex transition-transform duration-300 ease-in-out h-full"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {products.map((product) => (
              <div key={product.id} className="w-full flex-shrink-0 flex flex-col justify-between items-center h-full">
                {/* Image container */}
                <div className="flex-grow flex items-center justify-center">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={100}
                    height={100}
                    className="object-contain max-h-32"  // Ensure the image is contained and has a max height
                  />
                </div>
                {/* Text container with truncation */}
                <p className="text-sm text-center mt-2 px-2 line-clamp-2">
                  {product.name}
                </p>
              </div>
            ))}
          </div>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="absolute top-1/2 left-0 transform -translate-y-1/2"
          onClick={prevProduct}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="absolute top-1/2 right-0 transform -translate-y-1/2"
          onClick={nextProduct}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}


export default function Component() {
  const hotDeals = filterProducts('hot')
  const bestPrice = filterProducts('cheap')
  const todaysDeals = filterProducts('today')

  return (
    <div className="container mx-auto bg-white rounded-md p-8 mt-12 shadow-md">
      <div className="flex mr-5">
        <ProductSection title="Hot Deals" products={hotDeals} />
        <ProductSection title="Best Price" products={bestPrice} />
        <ProductSection title="Today's Deals" products={todaysDeals} />
      </div>
    </div>
  )
}
