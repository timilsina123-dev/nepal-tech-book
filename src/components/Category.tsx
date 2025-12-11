import React from "react";
import Template from "./../assets/template.svg";
import { Link } from "react-router-dom";
function Category() {
  const data = [
    "School Templates",
    "School Templates",
    "School Templates",
    "School Templates",
    "School Templates",
    "School Templates",
    "School Templates",
    "School Templates",
  ];
  return (
    <div className="mt-16 px-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-semibold sm:text-2xl">
          Browse by Category
        </h1>
        <h5 className="text-[#4B5563] max-sm:text-xs">
          Find exactly what you need from our curated collection
        </h5>
      </div>
      <div className="mt-8 grid grid-cols-2 grid-rows-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {data.map((el, i) => (
          <Link to="/template">
            <div
              key={i}
              className="flex cursor-pointer items-center gap-4 rounded border border-[#6A53EB] px-3 py-4 shadow-xl"
            >
              <img
                src={Template}
                alt="template icon"
                className="h-9 w-9 sm:h-12 sm:w-12"
              />
              <h1 className="font-semibold max-sm:text-[0.8rem]">{el}</h1>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Category;
