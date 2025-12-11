import React, { useEffect, useState } from "react";
import { authApi } from "../service/authService";
import RatingIcon from "./../assets/ratingIcon.svg";
interface handpickedItem {
  title: string;
  discountPrice: string;
  category: string;
  price: string;
  image: string;
  popularity?: string;
  description: string;
  ratings: string;
}

function HandpickedProducts() {
  const [handpickedProducts, setHandpickedProducts] = useState<
    handpickedItem[]
  >([]);
  useEffect(() => {
    async function fetchProducts() {
      const res = await authApi.handpickedproducts();
      const data = res.data;
      console.log(data);
      setHandpickedProducts(data);
    }
    fetchProducts();
  }, []);
  return (
    <div className="mt-14 px-4">
      <div className="flex">
        <div className="flex flex-1 flex-col gap-2 text-center">
          <h1 className="text-xl font-semibold sm:text-2xl">
            Featured Products
          </h1>
          <h3 className="text-xs text-[#4B5563] sm:text-base">
            Handpicked digital products for you
          </h3>
        </div>
        <div>
          <button className="rounded border-2 px-4 py-1">View All</button>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-3 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {handpickedProducts.map((el, i) => (
          <div className="flex flex-col gap-3 rounded">
            <div>
              <img
                src={el.image}
                alt="course"
                className="rounded object-cover"
              />
            </div>
            <div className="flex flex-col gap-2 px-3 py-2">
              <div className="flex items-center gap-2">
                <h1
                  className={`inline px-2 py-0.5 font-semibold rounded-full ${
                    el.category === "Course" && "bg-[#DBEAFE] text-[#2563EB]"
                  } 
                  ${
                    el.category === "Template" && "bg-[#E5E7EB] text-[#9333EA]"
                  }  
                  ${
                    el.category === "Software" && "bg-[#DCFCE7] text-[#16A34A]"
                  }  
                  ${el.category === "eBook" && "bg-[#FFEDD5] text-[#EA580C]"}  
                  `}
                >
                  {el.category}
                </h1>
                <div className="flex gap-1">
                  <img src={RatingIcon} alt="rating star" />
                  <h1>{el.ratings}</h1>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <h1 className="text-base font-semibold">{el.title}</h1>
                <p className="text-[#4B5563]">{el.description}</p>
              </div>
              <div className="mt-3 flex justify-between">
                <div className="flex gap-2 text-[#4B5563]">
                  <h1 className="line-through">RS{el.price}</h1>
                  <h1 className="font-bold">RS {el.discountPrice}</h1>
                </div>
                <button className="rounded bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-6 py-1.5 font-semibold text-white">
                  Download
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default HandpickedProducts;
