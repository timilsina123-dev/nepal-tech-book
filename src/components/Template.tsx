import React, { useEffect, useState } from "react";
import { authApi } from "../service/authService";
import Card from "./Card";
interface CoursesProps {
  title: string;
  category: string;
  description: string;
  ratings: string;
  downloads: string;
  popularity: string;
}
function Template() {
  const [courses, setCourses] = useState<CoursesProps[]>([]);
  const [text, setText] = useState("");
  const filteredCourses = courses.filter((el) =>
    el.title.toLowerCase().includes(text.toLowerCase())
  );
  useEffect(() => {
    window.scrollTo(0, 0);
    async function fetchCourses() {
      const res = await authApi.templatecourses();
      const data = res.data;
      console.log(data);
      setCourses(data);
    }
    fetchCourses();
  }, []);
  const options = [
    "1 Mukhi",
    "2 Mukhi",
    "3 Mukhi",
    "4 Mukhi",
    "5 Mukhi",
    "6 Mukhi",
    "7 Mukhi",
    "8 Mukhi",
    "9 Mukhi",
    "10+ Mukhi",
  ];
  const priceRange = [
    "Under ₹1,000",
    "₹1,000 - ₹3,000",
    "₹3,000 - ₹5,000",
    "₹5,000 - ₹10,000",
    "Above ₹10,000",
  ];
  return (
    <div className="">
      <div className="flex h-64 items-center justify-center bg-[#ECECEC]">
        <div className="my-auto flex flex-col items-center justify-center gap-1 text-2xl tracking-wider sm:text-3xl">
          <h1>Shop That You </h1>
          <h1>Desire</h1>
        </div>
      </div>
      <div className="mt-6 flex justify-center gap-4 px-2 text-[#374151]">
        <div className="w-1/2 sm:w-1/3">
          <input
            type="text"
            placeholder="Search"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded border px-4 py-1.5 outline-none sm:py-2"
          />
        </div>
        <div>
          <select className="rounded border px-3 py-1.5 outline-none sm:py-2">
            <option>Filter by File Type</option>
          </select>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-1 gap-4 px-6 md:grid-cols-[auto_1fr]">
        <div className="flex flex-col gap-2 self-start border px-4 py-2">
          <div className="flex justify-between">
            <h1 className="font-semibold">Filters</h1>
            <h1 className="text-[#D97706]">Reset All</h1>
          </div>
          <div>
            <h1>By Category</h1>
            <div className="mt-4 grid grid-cols-2 gap-2 text-[#374151]">
              {options.map((el, i) => (
                <h1
                  key={i}
                  className="w-fit cursor-pointer rounded-full border px-4 py-1 text-center"
                >
                  {el}
                </h1>
              ))}
            </div>
          </div>
          <div>
            <div className="mt-4">
              <h1>Price Range</h1>
              <div className="mt-2 flex flex-col gap-2 text-[#374151]">
                {priceRange.map((el, i) => (
                  <label
                    key={i}
                    className="flex cursor-pointer items-center gap-2"
                  >
                    <input
                      type="radio"
                      name="price"
                      className="cursor-pointer"
                    />
                    <span>{el}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <h1 className="px-2">Sort By</h1>
            <select className="border px-3 py-1 outline-none">
              <option>Most Popular</option>
            </select>
          </div>
        </div>

        <div>
          <Card data={filteredCourses} type="Courses" />
        </div>
      </div>
    </div>
  );
}

export default Template;
