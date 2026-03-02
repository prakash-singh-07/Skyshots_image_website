import React from "react";

const Categories = ({ handleCategoryClick }) => {
  let categories = [
    "Trending ",
    "Nature",
    "Technology",
    "People",
    "Animals",
    "Architecture",
    "Travel",
    "Food",
    "Indian",
    "Russian",
  ];

  return (
    <>
      <div className="bg-black/30 backdrop-blur border-b border-white/5  ">
        <div className="max-w-7xl mx-auto px-8 py-2.5">
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                onClick={() => handleCategoryClick(cat)}
                key={cat}
                className="px-4 py-1.5 text-white rounded-md bg-linear-to-b from-[#152331] to-[#1F1C2C] cursor-pointer"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Categories;
