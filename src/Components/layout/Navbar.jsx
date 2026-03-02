import React, { useState } from "react";
import { Camera, Search, Heart } from "lucide-react";

const Navbar = ({
  query,
  setQuery,
  onSearch,
  favorites,
  showFavorites,
  setShowFavorites,
}) => {
  return (
    <div className="bg-gradient-to-b from-black to-[#152331] border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3">
        {/* Top Section (Logo + Favorites) */}
        <div className="flex items-center justify-between">
          {/* Logo */}

          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Camera size={24} className="text-[#2774ae]" />
            <span className="text-xl font-bold text-white tracking-wide">
              SkyShots
            </span>
          </button>

          {/* Favorites */}
          <button
            onClick={() => setShowFavorites(!showFavorites)}
            className="relative bg-gradient-to-b from-[#002E5D] via-[#002E5D] to-[#2774ae] text-white px-4 py-2 rounded-lg"
          >
            <Heart
              size={16}
              className="inline-block mr-1"
              fill={showFavorites ? "currentColor" : "none"}
            />
            Favorites
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 w-5 h-5 text-xs rounded-full flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </button>
        </div>

        {/* Search Bar (Below on Mobile, Inline on Desktop) */}
        <div className="mt-4 sm:mt-0 sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:top-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-xl">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSearch()}
              placeholder="Search images..."
              className="w-full bg-gradient-to-b from-[#152331] to-[#1F1C2C] text-white px-10 py-2 rounded-lg border border-[#2774ae] focus:outline-none focus:ring-2 focus:ring-[#002E5D]"
            />

            <button
              onClick={onSearch}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-gradient-to-b from-[#002E5D] via-[#002E5D] to-[#2774ae] text-white px-4 py-1 rounded-lg text-sm"
            >
              GO
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
