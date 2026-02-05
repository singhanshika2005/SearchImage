import React, { useEffect, useState } from "react";

function IamgeCardx({ img, onPreview, allowDelete = false }) {
  if (!img || !img.urls) return null;

  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("savedImages")) || [];
    setLiked(saved.some(item => item.id === img.id));
  }, [img.id]);

  function toggleLike(e) {
    e.stopPropagation();
    const saved = JSON.parse(localStorage.getItem("savedImages")) || [];

    if (liked) {
      localStorage.setItem(
        "savedImages",
        JSON.stringify(saved.filter(item => item.id !== img.id))
      );
    } else {
      localStorage.setItem(
        "savedImages",
        JSON.stringify([...saved, img])
      );
    }
    setLiked(!liked);
  }

  function deleteImage(e) {
    e.stopPropagation();
    const saved = JSON.parse(localStorage.getItem("savedImages")) || [];
    localStorage.setItem(
      "savedImages",
      JSON.stringify(saved.filter(item => item.id !== img.id))
    );
    window.location.reload();
  }

  function downloadImage(e) {
    e.stopPropagation(); // prevent opening modal
    const link = document.createElement("a");
    link.href = `${img.links.download}&force=true`;
    link.download = img.alt_description || "unsplash-image";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div
      onClick={() => onPreview(img)}
      className="relative mb-6 cursor-pointer overflow-hidden rounded-xl shadow-lg bg-white group"
    >
      <img
        src={img.urls.small}
        alt={img.alt_description}
        className="w-full object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition">

        {/* Top buttons */}
        <div className="absolute top-3 left-3 right-3 flex justify-between">
          {allowDelete && (
            <button
              onClick={deleteImage}
              className="bg-white rounded-full px-2 py-1 text-sm"
            >
              ✕
            </button>
          )}
          <button
            onClick={toggleLike}
            className="text-2xl"
          >
            {liked ? "❤️" : "🤍"}
          </button>
        </div>

        {/* Download button */}
        <button
          onClick={downloadImage}
          className="absolute bottom-3 right-3 bg-white text-black text-xs px-3 py-1 rounded-full"
        >
          Download
        </button>

      </div>
    </div>
  );
}

export default IamgeCardx;
