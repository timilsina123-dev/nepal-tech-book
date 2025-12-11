import { useEffect, useState } from "react";
import Card from "./Card";
import { MoveRight } from "lucide-react";
import { authApi } from "../service/authService";
interface DigitalProudctProps {
  title: string;
  category: string;
  description: string;
  image?: string;
  ratings: string;
  downloads: string;
  popularity: string;
}
function FeaturedProducts() {
  const [digitalProudcts, setDigitalProducts] = useState<DigitalProudctProps[]>(
    []
  );
  useEffect(() => {
    async function fetchDigitalProducts() {
      const res = await authApi.digitalproducts();
      const data = res.data;

      setDigitalProducts(data);
    }
    fetchDigitalProducts();
  }, []);
  return (
    <div className="mt-14">
      <div className="flex flex-col items-center gap-1">
        <h1 className="text-blue-700">Featured Products</h1>
        <h3 className="text-2xl font-semibold">Top Selling Digital Products</h3>
        <h4 className="text-xs text-[#4B5563] sm:text-base">
          Handpicked premium products loved by thousands of customers
        </h4>
        <h6 className="text-xs text-[#4B5563] sm:text-base">worldwide</h6>
      </div>
      <div>
        <Card data={digitalProudcts} type="featured" />
      </div>
      <div className="mt-8 flex justify-center">
        <button className="flex items-center gap-2 rounded border-2 px-6 py-1.5 font-semibold">
          View All Products
          <MoveRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default FeaturedProducts;
