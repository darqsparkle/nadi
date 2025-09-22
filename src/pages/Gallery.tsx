import React from 'react'

const Gallery = () => {
  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12">Gallery</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Add gallery images */}
          <div className="bg-muted h-64 rounded-lg flex items-center justify-center">
            <span className="text-muted-foreground">Gallery Image 1</span>
          </div>
          <div className="bg-muted h-64 rounded-lg flex items-center justify-center">
            <span className="text-muted-foreground">Gallery Image 2</span>
          </div>
          {/* Add more gallery items */}
        </div>
      </div>
    </div>
  );
};

export default Gallery
