import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Category from "./Category";
import TopSeller from "./TopSeller";
import RecentUploads from "./RecentUploads";
import FeaturedProducts from "./FeaturedProducts";
import HandpickedProducts from "./HandpickedProducts";
import Testimonials from "./Testimonials";
import ChooseUs from "./ChooseUs";

function HomePage() {
  return (
    <div className="container mx-auto">
      <Hero />
      <Category />
      <TopSeller />
      <RecentUploads />
      <FeaturedProducts />
      <HandpickedProducts />
      <Testimonials />
      <ChooseUs />
    </div>
  );
}

export default HomePage;
