import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

function Accordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const items = [
    {
      title: "How to use",
      content:
        "Download the file, open it in Excel, and start entering your data in the highlighted fields.",
    },
    {
      title: "How to edit",
      content:
        "All editable cells are unlocked. Simply click and modify values as needed.",
    },
    {
      title: "Troubleshooting",
      content:
        "If formulas break, ensure macros are enabled and the file is opened in a compatible Excel version.",
    },
  ];

  return (
    <div className="w-full max-w-md rounded-lg border bg-white">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div key={index} className="border-b last:border-b-0">
            {/* Header */}
            <button
              onClick={() => toggleAccordion(index)}
              className="flex w-full items-center justify-between px-4 py-3 text-left"
            >
              <span>{item.title}</span>
              {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            {/* Animated Content */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="px-4 pb-4 text-sm text-gray-600">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Accordion;
