// src/components/roomDetail/ImageGallery.jsx
import { useState } from "react";

export const ImageGallery = ({ images, roomType }) => {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
        <img
          src="/placeholder.jpg"
          alt="Placeholder"
          className="w-full h-80 md:h-96 object-cover"
        />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
        <img
          src={images[selectedImage]}
          alt={`${roomType} - View ${selectedImage + 1}`}
          className="w-full h-80 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className={`relative overflow-hidden rounded-lg border-2 transition-all duration-200 ${
                selectedImage === idx
                  ? "border-amber-400 shadow-lg scale-105"
                  : "border-white/20 hover:border-white/40"
              }`}
            >
              <img
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                className="w-full h-16 md:h-20 object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
