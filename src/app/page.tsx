"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search } from "lucide-react";
import ProductCard from "@/components/v2/product-card";
import CategoryCard from "@/components/v2/category-card";
import Autoscroller from "@/components/v2/autoscroller";
import { productsData } from "@/lib/data";

export default function Main() {
  const BrandName = "Wavy Dealz";

  const [activeTab, setActiveTab] = useState("best-deals");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = (filter: any) => {
    let filtered = [];
    switch (filter) {
      case "hot-deals":
        filtered = productsData.filter((product) => product.hot);
        break;
      case "best-price":
        filtered = productsData.filter((product) => product.cheap);
        break;
      case "todays-deals":
        filtered = productsData.filter((product) => product.today);
        break;
      default:
        filtered = productsData;
    }
    if (searchQuery) {
      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return filtered;
  };

  const handleSearch = (e: any) => {
    setSearchQuery(e.target.value);
  };

  const tabMapping = {
    "All Products": "best-deals",
    "Best Sellers": "hot-deals",
    "Special Offers": "best-price",
    "Featured Products": "todays-deals",
  } as const;

  type TabName = keyof typeof tabMapping;

  interface DealsTabContentProps {
    filter: string;
    title: TabName;
  }

  const DealsTabContent = ({ filter, title }: DealsTabContentProps) => (
    <TabsContent value={tabMapping[title]}>
      <motion.h2
        className="text-3xl font-bold mb-6 text-green-700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {title}
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-6 gap-y-1">
        {filteredProducts(filter).map((product, index) => (
          <ProductCard key={product.name} product={product} index={index} />
        ))}
      </div>
    </TabsContent>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-green-500 to-green-700 text-white p-6 shadow-md">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.h1
            className="text-4xl font-extrabold"
            initial={{ x: -20 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.5 }}
          >
            {BrandName}
          </motion.h1>

          <nav className="bg-transparent w-full md:w-auto mr-auto rounded-full mx-8">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="w-full justify-start py-4 bg-transparent">
                {Object.keys(tabMapping).map((tabName) => (
                  <TabsTrigger
                    key={tabName}
                    value={tabMapping[tabName as TabName]}
                    className={`mx-1 px-4 py-2 transition-colors duration-300 rounded-md ${
                      activeTab === tabMapping[tabName as TabName]
                        ? "bg-teal-200 text-teal-800"
                        : "bg-transparent text-white hover:text-teal-900 hover:bg-teal-100"
                    }`}
                  >
                    {tabName}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </nav>

          <div className="flex w-full md:w-auto">
            <Input
              className="mr-2 bg-white/30 text-white border-none rounded-full input-placeholder-white"
              placeholder="Search Deals"
              value={searchQuery}
              onChange={handleSearch}
            />
            <Button className="bg-gradient-to-r from-green-500 to-green-700 text-white hover:opacity-90 rounded-full">
              <Search className="mr-2 h-4 w-4" /> Search
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mb-12">
          <CategoryCard
            name="Best Sellers"
            index={0}
            image="https://m.media-amazon.com/images/I/61giskL9XuL._AC_SL1500_.jpg"
            setActiveTab={setActiveTab}
            tabMapping={tabMapping}
          />
          <CategoryCard
            name="Special Offers"
            index={1}
            image="https://m.media-amazon.com/images/I/71I2r88GXhL._AC_SL1500_.jpg"
            setActiveTab={setActiveTab}
            tabMapping={tabMapping}
          />
          <CategoryCard
            name="Featured Products"
            index={2}
            image="https://m.media-amazon.com/images/I/71L6Yget68L._AC_SX569_.jpg"
            setActiveTab={setActiveTab}
            tabMapping={tabMapping}
          />
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          {Object.keys(tabMapping).map((tabName) => (
            <DealsTabContent
              key={tabName}
              filter={tabMapping[tabName as TabName]}
              title={tabName as TabName}
            />
          ))}
        </Tabs>

        <div
          className="bg-teal-100 p-12 mt-12 rounded-xl shadow-lg"
          style={{
            backgroundImage: `url('https://plus.unsplash.com/premium_photo-1661962532309-07c1e2270ada?q=80&w=1976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div
            className="flex flex-col justify-center items-center py-12 px-8 rounded-xl shadow-md"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.3)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)"
            }}
          >
            <h1 className="text-4xl font-extrabold text-gray-800 mb-4">HOT DEAL THIS WEEK</h1>
            <p className="text-xl text-gray-600">NEW COLLECTION UP TO 50% OFF</p>
          </div>
        </div>


        <Autoscroller />
      </main>

      <footer className="bg-gradient-to-r from-green-500 to-green-700 text-white mt-12 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h2 className="text-sm font-semibold mb-4">ABOUT US</h2>
              <p className="text-sm">
                {BrandName} is your ultimate destination for uncovering the most enticing Amazon discounts, from the latest sales to clearance treasures.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div>
                <h2 className="text-sm font-semibold mb-4">CATEGORIES</h2>
                <ul>
                  {Object.keys(tabMapping).map((tabName) => (
                      <li
                      key={tabName}
                      className="text-sm mb-2 cursor-pointer"
                      onClick={() => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                        setActiveTab(tabMapping[tabName as TabName]);
                      }}
                    >
                      {tabName}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div>
                <h2 className="text-sm font-semibold mb-4">INFORMATION</h2>
                <ul>
                  <li className="text-sm mb-2">
                    <a href="/privacy-policy">Privacy Policy</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 text-center">
          <p>&copy; 2024 {BrandName}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
