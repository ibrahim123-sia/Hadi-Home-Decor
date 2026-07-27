import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import axios from "axios";
import { formatPrice } from "../../utils/formatPrice";
import { BACKEND_URL } from "../../config";

const NewArrivals = () => {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollStart, setScrollStart] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `${BACKEND_URL}/api/products/new-arrivals`
        );
        
        const products = Array.isArray(response.data) ? response.data : [];
        setNewArrivals(products);
        
      } catch (err) {
        console.error("Error fetching new arrivals:", err);
        setError(err.message || "Failed to load new arrivals");
        setNewArrivals([]);
      } finally {
        setLoading(false);
      }
    };
    
    fetchNewArrivals();
  }, []);

  const scroll = (direction) => {
    const scrollAmount = direction === "left" ? -340 : 340;
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const updateScrollButtons = () => {
    const container = scrollRef.current;
    if (container) {
      setCanScrollLeft(container.scrollLeft > 0);
      setCanScrollRight(
        container.scrollLeft + container.clientWidth < container.scrollWidth - 10
      );
    }
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (container) {
      updateScrollButtons();
      container.addEventListener("scroll", updateScrollButtons);
    }
    return () => {
      if (container) {
        container.removeEventListener("scroll", updateScrollButtons);
      }
    };
  }, [newArrivals]);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX);
    setScrollStart(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const walk = e.pageX - startX;
    scrollRef.current.scrollLeft = scrollStart - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  if (loading) {
    return (
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-gold-600 mb-2 font-semibold">Fresh From Workshops</p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-6">New Arrivals</h2>
          <div className="flex justify-center my-8">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gold-500"></div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !newArrivals || newArrivals.length === 0) {
    return null; // Graceful hide if no new arrivals
  }

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 relative">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 mb-2 block">
              Fresh In Stock
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900">
              New Masterpieces
            </h2>
            <p className="text-sm text-slate-600 mt-2 max-w-xl">
              Handpicked Jhomars, bespoke Fanuse, and luxury tables newly added to elevate your interior décor.
            </p>
          </div>
          
          {/* Navigation Arrows */}
          <div className="hidden md:flex space-x-3 mt-4 md:mt-0">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`p-3 rounded-full border border-gold-500/30 ${
                canScrollLeft
                  ? "bg-white text-slate-900 shadow-md hover:bg-gold-500 hover:text-slate-950"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed"
              } transition-all duration-200`}
              aria-label="Scroll left"
            >
              <FiChevronLeft className="text-lg" />
            </button>
            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`p-3 rounded-full border border-gold-500/30 ${
                canScrollRight
                  ? "bg-white text-slate-900 shadow-md hover:bg-gold-500 hover:text-slate-950"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed"
              } transition-all duration-200`}
              aria-label="Scroll right"
            >
              <FiChevronRight className="text-lg" />
            </button>
          </div>
        </div>

        {/* Product Carousel */}
        <div
          ref={scrollRef}
          className={`relative overflow-x-auto flex gap-6 scrollbar-hide pb-6 ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
        >
          {newArrivals.map((product) => {
            const productId = product?._id || product?.id;
            const productName = product?.name || "Unnamed Product";
            const productPrice = product?.price || 0;
            const discountPrice = product?.discountPrice;
            const category = product?.category || "Home Decor";
            const productImages = product?.images || [];
            const mainImage = productImages[0] || {};
            
            if (!productId) return null;

            return (
              <div
                key={productId}
                className="flex-shrink-0 w-72 sm:w-80 group relative bg-white rounded-2xl border border-gold-500/15 overflow-hidden shadow-luxury hover:border-gold-500/50 transition-all duration-300"
              >
                <div className="relative overflow-hidden aspect-[4/5] bg-slate-100">
                  {mainImage.url ? (
                    <img
                      src={mainImage.url}
                      alt={mainImage.altText || productName}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      draggable="false"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-slate-200 flex items-center justify-center text-xs text-gray-400">
                      Hadi Decor
                    </div>
                  )}

                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 bg-[#0f141d]/90 text-gold-300 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full backdrop-blur-sm border border-gold-500/20">
                    {category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-serif font-bold text-slate-900 text-lg line-clamp-1 group-hover:text-gold-600 transition-colors">
                    {productName}
                  </h3>
                  
                  <div className="flex items-center gap-2 mt-2">
                    <span className="font-bold text-gold-700 text-base">
                      {formatPrice(discountPrice || productPrice)}
                    </span>
                    {discountPrice && (
                      <span className="text-xs text-gray-400 line-through">
                        {formatPrice(productPrice)}
                      </span>
                    )}
                  </div>
                </div>

                <Link
                  to={`/product/${productId}`}
                  className="absolute inset-0 z-10"
                  aria-label={`View ${productName}`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;