// import CardImage from "./../assets/cardImage.svg";
// import TemplateIcon from "./../assets/templateIcon.svg";
// import RatingIcon from "./../assets/ratingIcon.svg";
// import DownloadsIcon from "./../assets/downloadIcon.svg";
// interface CardItem {
//   title: string;
//   category: string;
//   description: string;
//   ratings: string;
//   image?: string;
//   discountPrice?: string;
//   price?: string;

//   downloads: string;
//   popularity: string;
// }
// interface CardProps {
//   data: CardItem[];
//   type: string;
// }
// function Card({ data, type }: CardProps) {
//   return (
//     <div className="mt-6 grid auto-rows-fr grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
//       {data.map((el, i) => (
//         <div
//           className="flex h-full flex-col gap-3 rounded border border-gray-200 pb-4 text-[#4B5563]"
//           key={i}
//         >
//           <div className="relative z-10">
//             <img
//               src={el.image || CardImage}
//               alt="Card"
//               className="h-48 w-full rounded-md object-cover"
//             />
//             <div
//               className={`absolute right-2 top-2 rounded-full ${
//                 el.popularity === "Bestseller" && "bg-[#EC4899]"
//               } px-4 py-1 text-xs font-semibold tracking-wide text-white
//               ${el.popularity === "New" && "bg-[#22C55E]"}
//               ${el.popularity === "Popular" && "bg-[#6366F1]"}
//               `}
//             >
//               {el.popularity}
//             </div>
//           </div>
//           <div className="flex flex-1 flex-col gap-3 px-4">
//             <div className="flex gap-2">
//               <img src={TemplateIcon} alt="template icon" />
//               <h3 className="text-[#4B5563]">{el.category}</h3>
//             </div>
//             <h2 className="text-base font-semibold text-black sm:text-base">
//               {el.title}
//             </h2>
//             <p>{el.description}</p>
//             {type === "featured" && (
//               <div className="flex items-center justify-between">
//                 <div className="flex items-center gap-2">
//                   <h1 className="font-semibold line-through">RS{el.price}</h1>
//                   <h1 className="font-bold">RS {el.discountPrice}</h1>
//                 </div>
//                 <div>
//                   <button className="rounded bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-6 py-1 text-white">
//                     Get Access
//                   </button>
//                 </div>
//               </div>
//             )}
//             <div className="mt-auto flex items-center gap-6">
//               <div className="flex items-center gap-2">
//                 <div>
//                   <img src={RatingIcon} alt="Rating star icon" />
//                 </div>
//                 <h2>{el.ratings}</h2>
//               </div>

//               <div className="flex items-center gap-2">
//                 <div>
//                   <img src={DownloadsIcon} alt="Download icon" />
//                 </div>
//                 <h2 className="text-[#4B5563]">{el.downloads} downloads</h2>
//               </div>
//             </div>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default Card;
import CardImage from "./../assets/cardImage.svg";
import TemplateIcon from "./../assets/templateIcon.svg";
import RatingIcon from "./../assets/ratingIcon.svg";
import DownloadsIcon from "./../assets/downloadIcon.svg";
interface CardItem {
  title: string;
  category: string;
  description: string;
  ratings: string;
  image?: string;
  discountPrice?: string;
  price?: string;

  downloads: string;
  popularity: string;
}
interface CardProps {
  data: CardItem[];
  type: string;
}
function Card({ data, type }: CardProps) {
  return (
    <div
      className={`mt-6 grid auto-rows-fr grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:${
        type === "Courses" ? "grid-cols-3" : "grid-cols-4"
      }`}
    >
      {data.map((el, i) => (
        <div
          className="flex h-full flex-col gap-3 rounded border border-gray-200 pb-4 text-[#4B5563]"
          key={i}
        >
          <div className="relative z-10">
            <img
              src={el.image || CardImage}
              alt="Card"
              className="h-48 w-full rounded-md object-cover"
            />
            <div
              className={`absolute right-2 top-2 rounded-full ${
                el.popularity === "Bestseller" && "bg-[#EC4899]"
              } px-4 py-1 text-xs font-semibold tracking-wide text-white
              ${el.popularity === "New" && "bg-[#22C55E]"} 
              ${el.popularity === "Popular" && "bg-[#6366F1]"}
              `}
            >
              {el.popularity}
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-3 px-4">
            <div className="flex gap-2">
              <img src={TemplateIcon} alt="template icon" />
              <h3 className="text-[#4B5563]">{el.category}</h3>
            </div>
            <h2 className="text-base font-semibold text-black sm:text-base">
              {el.title}
            </h2>
            <p>{el.description}</p>
            {type === "featured" && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h1 className="font-semibold line-through">RS{el.price}</h1>
                  <h1 className="font-bold">RS {el.discountPrice}</h1>
                </div>
                <div>
                  <button className="rounded bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] px-6 py-1 text-white">
                    Get Access
                  </button>
                </div>
              </div>
            )}
            <div className="mt-auto flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div>
                  <img src={RatingIcon} alt="Rating star icon" />
                </div>
                <h2>{el.ratings}</h2>
              </div>

              <div className="flex items-center gap-2">
                <div>
                  <img src={DownloadsIcon} alt="Download icon" />
                </div>
                <h2 className="text-[#4B5563]">{el.downloads} downloads</h2>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Card;
