import React, { useEffect, useState } from "react";
import Navbar from "./Components/layout/Navbar";
import Categories from "./Components/layout/Categories";
import ImageGrid from "./Components/Images/ImageGrid";
import LoadingSpinner from "./Components/Ui/LoadingSpinner";
import FavoritesHeader from "./Components/Ui/FavoritesHeader";

import { useFavorites } from "./Hooks/UseFavorites";
import { useInfiniteScroll } from "./Hooks/UseInfiniteScroll";
import { useImageFetch } from "./Hooks/UseImageFetch";


const App = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [showFavorites, setShowFavorites] = useState(false);

  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const {
    images,
    loading,
    loadingMore,
    error,
    hasMore,
    fetchImages,
    resetImages,
  } = useImageFetch();

  useEffect(() => {
    fetchImages(query, 1, false);
  }, []);

  useEffect(() => {
    if (page > 1) {
      // fetchImages(query, 1, false);
      fetchImages(query, page, true);
    }
  }, [page]);

  useInfiniteScroll(() => {
    if (!loadingMore && hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  }, [loadingMore, hasMore, loading]);

  const handleSearch = () => {
    if (query.trim()) {
      setPage(1);
      resetImages();
      fetchImages(query, 1, false);
      setShowFavorites(false);
    }
  };

  const handleCategoryClick = (cat) => {
    const searchTerm = cat === "Trending" ? "nature" : cat;
    setQuery(searchTerm);
    setPage(1);
    resetImages();
    setShowFavorites(false);
    fetchImages(searchTerm, 1, false);
  };

  const displayImages = showFavorites ? favorites : images;



  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-black to-[#152331]">
        <Navbar
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          favorites={favorites}
          showFavorites={showFavorites}
          setShowFavorites={setShowFavorites}
        />

        <Categories handleCategoryClick={handleCategoryClick} />

        <main className="max-w-6xl mx-auto px-8 py-8">
          {showFavorites && (
            <FavoritesHeader count={favorites.length} onBack={()=>setShowFavorites(false)} />
          )}


          {loading ? (
            <LoadingSpinner />
          ) : (
            <>
              <ImageGrid
                images={displayImages}
                onToggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
              />

              {loadingMore && !showFavorites && (
                <div className="flex flex-col items-center justify-center py-12">
                  <div className="w-10 h-10 border-3 border-[#fcf2f2] border-t-[#fcd31d] rounded-full animate-spin"></div>
                  <p className="mt-3 text-[#fcd31d] text-sm">Loading more...</p>
                </div>
              )}

              {!hasMore && images.length > 0 && !showFavorites && (
                <>
                  <div className="text-center py-12">
                    <p className="text-[#fcd31d] text-xl">That's all for now</p>
                  </div>
                </>
              )}
            </>
          )}
        </main>
      </div>
    </>
  );
};

export default App;