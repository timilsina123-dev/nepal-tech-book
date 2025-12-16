import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useData } from "../context/DataContext";
import AddToCartIcon from "./../assets/AddtoCart.svg";
import Tick from "./../assets/tick2.svg";
import Accordion from "./Accordian";
import RatingDescription from "./RatingDescription";
import Card from "./Card";
import { authApi } from "../service/authService";
import { toast } from "react-toastify";
interface DigitalProudctProps {
  title: string;
  category: string;
  description: string;
  image?: string;
  ratings: string;
  downloads: string;
  popularity: string;
}
function Description() {
  const [digitalProudcts, setDigitalProducts] = useState<DigitalProudctProps[]>(
    []
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    async function fetchDigitalProducts() {
      const res = await authApi.digitalproducts();
      const data = res.data;

      setDigitalProducts(data);
    }
    fetchDigitalProducts();
  }, []);
  const features = [
    " Auto grade calculation",
    "Auto total 3 percentage",
    "Print friendly",
    "Supports Nepali/English both",
    "School logo customizable",
    "Multiple sheets ready",
  ];
  const { id } = useParams();

  const { handpickedProducts, setCart } = useData();

  const filter = handpickedProducts.find((el) => String(el.id) === id);

  if (!filter) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading...
      </div>
    );
  }
  return (
    <>
      <div className="container mx-auto mt-8 grid grid-cols-1 px-2 md:mt-16 md:grid-cols-2">
        <div>
          <img
            src={filter?.image}
            alt="Course "
            className="h-64 w-full object-cover md:h-72 md:w-auto"
          />
        </div>
        <div className="flex flex-col items-center gap-8">
          <div className="flex w-full flex-col gap-4 rounded border px-6 py-2 md:w-96">
            <h1 className="font-semibold">File Information</h1>
            <div className="flex justify-between">
              <h1 className="text-[#4B5563]">File Type</h1>
              <h1 className="font-semibold">Excel</h1>
            </div>
            <div className="flex justify-between">
              <h1 className="text-[#4B5563]">Version</h1>
              <h1 className="font-semibold">Excel 2016/2013/365</h1>
            </div>
            <div className="flex justify-between">
              <h1 className="text-[#4B5563]">File Size</h1>
              <h1 className="font-semibold">25 KB</h1>
            </div>
            <div className="flex justify-between">
              <h1 className="text-[#4B5563]">Last Updated</h1>
              <h1 className="font-semibold">Oct 10 2023</h1>
            </div>
            <div className="flex justify-between">
              <h1 className="text-[#4B5563]">Editable</h1>
              <h1 className="font-semibold">Yes</h1>
            </div>
            <div className="flex justify-between">
              <h1 className="text-[#4B5563]">Formula Protected</h1>
              <h1 className="font-semibold">Yes</h1>
            </div>
            <div className="flex justify-between">
              <h1 className="text-[#4B5563]">Compatibility</h1>
              <h1 className="font-semibold">Mac/Windows</h1>
            </div>
          </div>
          <div className="flex w-full flex-col gap-4 rounded border px-6 py-2 md:w-96">
            <div className="flex w-full flex-col gap-3 font-semibold">
              <h1>Download</h1>
              <h1>RS {filter?.discountPrice}</h1>
            </div>
            <div className="flex gap-12">
              <h1 className="cursor-pointer rounded border px-5 py-1.5 font-semibold text-[#15803D]">
                eSewa
              </h1>
              <h1 className="cursor-pointer rounded border px-5 py-1.5 font-semibold text-[#7E22CE]">
                Khalti
              </h1>
              <h1 className="cursor-pointer rounded border px-5 py-1.5 font-semibold text-[#B91C1C]">
                Bank
              </h1>
            </div>
            <div className="mt-3 flex cursor-pointer flex-col items-center gap-3">
              <button className="w-full rounded bg-[#2563EB] py-2.5 text-white">
                Download Now
              </button>
              <div
                className="flex w-full cursor-pointer justify-center gap-5 rounded bg-[#F3F4F6] py-2.5"
                onClick={() => {
                  setCart((cart) => [filter, ...cart]);
                  toast.success("Item added to cart✅", { autoClose: 1500 });
                }}
              >
                <img src={AddToCartIcon} alt="Add to Cart Icon" />
                <button>Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-5 grid grid-cols-1 items-start justify-between px-2 sm:grid-cols-2">
        <div className="flex w-full flex-col gap-3 rounded-xl border px-6 py-4 text-[#374151] shadow-xl sm:w-fit md:w-96">
          <h1 className="text-xl font-semibold text-black">Features</h1>
          <div className="flex flex-col gap-2 text-base">
            {features.map((el, i) => (
              <h1 className="flex gap-2" key={i}>
                <img src={Tick} alt="tick icon" />
                {el}
              </h1>
            ))}
          </div>
        </div>
        <div className="flex justify-center py-4">
          <div className="flex w-full flex-col gap-3 rounded-md border px-4 py-4 shadow-lg sm:w-96">
            <h1 className="text-xl font-semibold">FAQs</h1>
            <div className="flex flex-col gap-1">
              <h1 className="font-semibold">Is this template free to use?</h1>
              <p className="text-[#4B5563]">
                This is a premium template available for Rs. 150. You get
                lifetime access and free updates.
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="font-semibold">
                Can I make changes to the template?
              </h1>
              <p className="text-[#4B5563]">
                Yes, the template is fully editable. You can customize colors,
                fonts, add your school logo, and modify the grading scale.
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="font-semibold">Do you provide support?</h1>
              <p className="text-[#4B5563]">
                Yes, we provide email support for all template purchases.
                Contact us if you need help with setup or customization.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-6 py-4">
        <div className="flex w-full flex-col gap-3 sm:w-1/2">
          <h1 className="px-2 text-xl font-semibold">Instruction</h1>
          <Accordion />
        </div>
      </div>
      <div className="container mx-auto mt-6 justify-center px-2 sm:mt-14">
        <div className="flex justify-center rounded-md border">
          <RatingDescription />
        </div>
      </div>
      <div className="mb-6 mt-12 px-4">
        <h1 className="text-center text-xl font-semibold">Related Templates</h1>
        <Card data={digitalProudcts} type="featured" />
      </div>
    </>
  );
}

export default Description;
