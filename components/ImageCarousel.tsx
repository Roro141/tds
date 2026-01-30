"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CarouselImage {
  src: string;
  alt: string;
}

interface ImageCarouselProps {
  images?: CarouselImage[];
  interval?: number;
  showPlaceholders?: boolean;
  /** Set false for full-bleed hero (no rounded corners, no nav UI) */
  hero?: boolean;
}

export default function ImageCarousel({
  images = [],
  interval = 5000,
  showPlaceholders = true,
  hero = false,
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Default placeholder images if none provided
  const placeholderImages: CarouselImage[] = [
    { src: "", alt: "Event photo 1" },
    { src: "", alt: "Event photo 2" },
    { src: "", alt: "Event photo 3" },
    { src: "", alt: "Event photo 4" },
  ];

  const displayImages = images.length > 0 ? images : (showPlaceholders ? placeholderImages : []);

  useEffect(() => {
    if (displayImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayImages.length);
    }, interval);

    return () => clearInterval(timer);
  }, [displayImages.length, interval]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % displayImages.length);
  };

  if (displayImages.length === 0) return null;

  return (
    <div className={`relative w-full h-full overflow-hidden bg-primary-100 ${hero ? "rounded-none" : "rounded-xl"}`}>
      {/* Image container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          {displayImages[currentIndex].src ? (
            <img
              src={displayImages[currentIndex].src}
              alt={displayImages[currentIndex].alt}
              className="w-full h-full object-cover"
            />
          ) : (
            // Placeholder design
            <div className="w-full h-full bg-gradient-to-br from-primary-200 via-primary-300 to-primary-400 flex items-center justify-center">
              <div className="text-center text-ink">
                <svg
                  className="w-16 h-16 mx-auto mb-4 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="font-sans text-sm">Image placeholder {currentIndex + 1}</p>
                <p className="font-sans text-xs mt-1 opacity-70">Add your photos here</p>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows - hidden in hero mode (overlay covers; auto-advance only) */}
      {displayImages.length > 1 && !hero && (
        <>
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary-200 text-ink rounded-full flex items-center justify-center shadow-lg hover:bg-primary-300 transition-colors duration-200 z-10"
            aria-label="Previous image"
          >
            <svg className="w-5 h-5 text-primary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-primary-200 text-ink rounded-full flex items-center justify-center shadow-lg hover:bg-primary-300 transition-colors duration-200 z-10"
            aria-label="Next image"
          >
            <svg className="w-5 h-5 text-primary-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Dots indicator - hidden in hero mode */}
      {displayImages.length > 1 && !hero && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {displayImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-white w-6"
                  : "bg-white/50 hover:bg-white/70"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
