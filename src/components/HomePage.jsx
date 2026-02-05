import React, { useEffect, useState } from "react";
import IamgeCardx from "../components/IamgeCardx";

function HomePage() {
  const [view, setView] = useState("search");
  const [allImage, setAllImage] = useState([]);
  const [savedImages, setSavedImages] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("savedImages")) || [];
    setSavedImages(saved);
  }, [view]);

  async function fetchImage(reset = false) {
    if (!search) return;
    setLoading(true);

    const res = await fetch(
      `https://api.unsplash.com/search/photos?page=${page}&query=${search}&per_page=16&client_id=hl_hWM-KgpMrszqEC8I44CbpTjveujxaWlA7dTNOw3o`
    );
    const data = await res.json();

    setAllImage(prev =>
      reset ? data.results : [...prev, ...data.results]
    );
    setLoading(false);
  }

  function handleSearch() {
    setAllImage([]);
    setPage(1);
    fetchImage(true);
  }

  function handleEnter(e) {
    if (e.key === "Enter") handleSearch();
  }

  function clearSaved() {
    localStorage.removeItem("savedImages");
    setSavedImages([]);
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-sky-100 via-pink-100 to-black-700 px-4 py-10">

      {/* TOP BAR */}
      <div className="max-w-7xl mx-auto flex justify-between items-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-serif font-extrabold 
               bg-gradient-to-r from-pink-700 via-purple-800 to-pink-900
               bg-clip-text text-transparent tracking-wider drop-shadow-lg
               transition-transform duration-500 ease-in-out
               hover:scale-105 hover:drop-shadow-[0_0_20px_rgba(219,39,119,0.8)]">
  Pixora
</h2>




        <button
          onClick={() => setView(view === "search" ? "saved" : "search")}
          className="px-6 py-2 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
        >
          {view === "search" ? "Saved ❤️" : "Back"}
        </button>
      </div>

      {/* MAIN HEADING */}
      <div className="text-center mb-14">
        <h1 className="text-5xl sm:text-6xl font-serif font-bold
          bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500
          bg-clip-text text-transparent">
          Discover Beautiful Images
        </h1>

        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Search, preview and save stunning photos from Unsplash.
        </p>
      </div>

      {/* SEARCH PAGE */}
      {view === "search" && (
        <>
          <div className="flex flex-col sm:flex-row justify-center gap-3 mb-12">
            <input
              type="search"
              value={search}
              onChange={e => setSearch(e.target.value)}
              onKeyDown={handleEnter}
              placeholder="Search images..."
              className="w-full sm:w-[420px] px-5 py-3 rounded-full shadow-md outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <button
              onClick={handleSearch}
              className="px-8 py-3 rounded-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
            >
              Search
            </button>
          </div>

          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
            {allImage.map(img => (
              <IamgeCardx
                key={img.id}
                img={img}
                onPreview={setPreview}
              />
            ))}

            {loading &&
              Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="mb-6 h-64 rounded-xl bg-gray-300 animate-pulse"
                />
              ))}
          </div>
        </>
      )}

      {/* SAVED PAGE */}
      {view === "saved" && (
        <>
          {savedImages.length > 0 && (
            <div className="text-right mb-6 max-w-7xl mx-auto">
              <button
                onClick={clearSaved}
                className="px-5 py-2 rounded-full bg-rose-500 text-white font-semibold hover:bg-rose-600"
              >
                Clear All
              </button>
            </div>
          )}

          {savedImages.length === 0 ? (
            <p className="text-center text-xl text-gray-600 mt-24">
              No saved images ❤️
            </p>
          ) : (
            <div className="max-w-7xl mx-auto columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
              {savedImages.map(img => (
                <IamgeCardx
                  key={img.id}
                  img={img}
                  onPreview={setPreview}
                  allowDelete
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* IMAGE MODAL */}
      {preview && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4">
          <div className="relative max-w-5xl w-full animate-modalScale">
            <button
              onClick={() => setPreview(null)}
              className="absolute -top-10 right-0 text-white text-3xl"
            >
              ✕
            </button>

            <img
              src={preview.urls.regular}
              alt={preview.alt_description}
              className="mx-auto max-h-[85vh] object-contain rounded-xl shadow-2xl"
            />

            <p className="text-white text-center mt-4">
              {preview.alt_description || "Unsplash Image"}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

export default HomePage;
