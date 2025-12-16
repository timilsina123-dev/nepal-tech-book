import star from "./../assets/fivestar.svg";
import Review1 from "./../assets/review1.svg";
import Review2 from "./../assets/review2.svg";
import { SendHorizontal } from "lucide-react";

const dummyData = [
  {
    review:
      "The quality of digital products here is outstanding. I've purchased several templates and they've saved me countless hours. Highly recommended!",
    name: "Sarah Johnson",
    profession: "Product Designer",
    image: Review2,
  },
  {
    review:
      "The quality of digital products here is outstanding. I've purchased several templates and they've saved me countless hours. Highly recommended!",
    name: "Michael Chen",
    profession: "Software Developer",
    image: Review1,
  },
  {
    review:
      "The quality of digital products here is outstanding. I've purchased several templates and they've saved me countless hours. Highly recommended!",
    name: "Emily Rodriguez",
    profession: "Marketing Manager",
    image: Review2,
  },
];

function RatingDescription() {
  return (
    <div className="flex flex-col">
      <h1 className="w-fit self-center rounded-xl border-2 border-t-0 px-6 py-2">
        Please Write Product Review
      </h1>
      <div className="mt-4 grid gap-4 px-4 py-2 sm:grid-cols-2 md:grid-cols-3 lg:px-8 lg:py-4">
        {dummyData.map((el, i) => (
          <div
            key={i}
            className="flex flex-col gap-3 rounded-lg bg-white px-4 py-6 text-[#6B7280] shadow-xl"
          >
            <div className="mt-2">
              <img src={star} alt="five star" />
            </div>
            <h1 className="mt-2">{el.review}</h1>
            <div className="mt-4 flex gap-4">
              <div>
                <img src={el.image} alt="user " />
              </div>
              <div>
                <h1 className="font-semibold text-black">{el.name}</h1>
                <h1>{el.profession}</h1>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex w-full items-center justify-between gap-6 self-center rounded-2xl border-2 border-b-0 border-gray-300 px-8 py-2 sm:w-1/2">
        <input
          type="text"
          placeholder="Type Your Honest Review Here..."
          className="w-full rounded-xl text-center placeholder-black outline-none"
        />
        <SendHorizontal className="cursor-pointer" />
      </div>
    </div>
  );
}

export default RatingDescription;
