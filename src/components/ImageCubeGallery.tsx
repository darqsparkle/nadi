import React, { useEffect, useState } from "react";

const images = [
  "https://images.pexels.com/photos/842567/pexels-photo-842567.jpeg",
  "https://images.pexels.com/photos/1704120/pexels-photo-1704120.jpeg",
  "https://images.pexels.com/photos/1054222/pexels-photo-1054222.jpeg",
  "https://images.pexels.com/photos/3903926/pexels-photo-3903926.jpeg",
  "https://images.pexels.com/photos/1169754/pexels-photo-1169754.jpeg",
  "https://images.pexels.com/photos/301920/pexels-photo-301920.jpeg",
  "https://images.pexels.com/photos/54101/pexels-photo-54101.jpeg",
  "https://images.pexels.com/photos/164186/pexels-photo-164186.jpeg",
];

const ImageCubeGallery = () => {
  const [currentIndexes, setCurrentIndexes] = useState<number[]>(
    Array(6).fill(0).map((_, i) => i % images.length) // 6 images for the gallery
  );
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Auto-rotate images every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndexes(prev => 
        prev.map(index => (index + 1) % images.length)
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-24 px-4 max-w-7xl mx-auto">
      <h3 className="text-3xl md:text-4xl font-bold text-center text-primary mb-12">
        Glimpses of Nadi Astrology
      </h3>

      {/* Overlay for maximized image */}
      {hoveredIndex !== null && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 transition-opacity duration-300"
          onClick={() => setHoveredIndex(null)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <img
              src={images[currentIndexes[hoveredIndex]]}
              alt={`Maximized Gallery ${hoveredIndex}`}
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            />
            <button
              className="absolute top-4 right-4 text-white text-2xl font-bold bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-70 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setHoveredIndex(null);
              }}
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Gallery Grid - 2 rows with specific layout */}
      <div className="grid grid-cols-4 grid-rows-2 gap-4 h-[600px] max-w-6xl mx-auto">
        {/* Row 1 */}
        <div 
          className="col-span-1 row-span-1 cursor-pointer transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:z-10 group"
          onClick={() => setHoveredIndex(0)}
        >
          <div className="relative w-full h-full overflow-hidden rounded-xl">
            <img
              src={images[currentIndexes[0]]}
              alt="Gallery 1"
              className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 group-hover:contrast-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
              <div className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Click to enlarge
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white group-hover:border-opacity-50 rounded-xl transition-all duration-300"></div>
          </div>
        </div>

        <div 
          className="col-span-1 row-span-1 cursor-pointer transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:z-10 group"
          onClick={() => setHoveredIndex(1)}
        >
          <div className="relative w-full h-full overflow-hidden rounded-xl">
            <img
              src={images[currentIndexes[1]]}
              alt="Gallery 2"
              className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 group-hover:contrast-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
              <div className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Click to enlarge
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white group-hover:border-opacity-50 rounded-xl transition-all duration-300"></div>
          </div>
        </div>

        <div 
          className="col-span-1 row-span-2 cursor-pointer transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:z-10 group"
          onClick={() => setHoveredIndex(2)}
        >
          <div className="relative w-full h-full overflow-hidden rounded-xl">
            <img
              src={images[currentIndexes[2]]}
              alt="Gallery 3"
              className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 group-hover:contrast-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
              <div className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Click to enlarge
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white group-hover:border-opacity-50 rounded-xl transition-all duration-300"></div>
          </div>
        </div>

        <div 
          className="col-span-1 row-span-2 cursor-pointer transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:z-10 group"
          onClick={() => setHoveredIndex(3)}
        >
          <div className="relative w-full h-full overflow-hidden rounded-xl">
            <img
              src={images[currentIndexes[3]]}
              alt="Gallery 4"
              className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 group-hover:contrast-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
              <div className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Click to enlarge
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white group-hover:border-opacity-50 rounded-xl transition-all duration-300"></div>
          </div>
        </div>

        {/* Row 2 */}
        <div 
          className="col-span-1 row-span-1 cursor-pointer transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:z-10 group"
          onClick={() => setHoveredIndex(4)}
        >
          <div className="relative w-full h-full overflow-hidden rounded-xl">
            <img
              src={images[currentIndexes[4]]}
              alt="Gallery 5"
              className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 group-hover:contrast-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
              <div className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Click to enlarge
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white group-hover:border-opacity-50 rounded-xl transition-all duration-300"></div>
          </div>
        </div>

        <div 
          className="col-span-1 row-span-1 cursor-pointer transform transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:z-10 group"
          onClick={() => setHoveredIndex(5)}
        >
          <div className="relative w-full h-full overflow-hidden rounded-xl">
            <img
              src={images[currentIndexes[5]]}
              alt="Gallery 6"
              className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110 group-hover:contrast-110"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
              <div className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                Click to enlarge
              </div>
            </div>
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white group-hover:border-opacity-50 rounded-xl transition-all duration-300"></div>
          </div>
        </div>
      </div>

      <style>{`
        /* Remove the aspect ratio styles as we're using explicit grid layout */
      `}</style>
    </div>
  );
};

export default ImageCubeGallery;