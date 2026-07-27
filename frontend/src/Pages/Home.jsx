import React, { useEffect, useState } from "react";
import Hero from "../components/Layout/Hero";
import CategoryCollectionSection from "../components/Product/CategoryCollectionSection";
import NewArrivals from "../components/Product/NewArrivals";
import ProductDetails from "../components/Product/ProductDetail";
import ProductGrid from "../components/Product/ProductGrid";
import FeaturedCollection from "../components/Product/FeaturedCollection";
import FeaturesSection from "../components/Product/FeaturesSection";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { BACKEND_URL } from "../config";
import { fetchProductsByFilters } from "../redux/slices/productSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [bestSellerProduct, setbestSellerProduct] = useState(null);

  useEffect(() => {
    // Fetch products for Chandeliers & Jhomar featured grid
    dispatch(
      fetchProductsByFilters({
        category: "Chandeliers & Jhomar",
        limit: 8,
      })
    );

    // Fetch best seller product
    const fetchBestSeller = async () => {
      try {
        const response = await axios.get(
          `${BACKEND_URL}/api/products/best-seller`
        );
        setbestSellerProduct(response.data);
      } catch (err) {
        console.error("Error fetching best seller:", err);
      }
    };
    fetchBestSeller();
  }, [dispatch]);

  return (
    <div className="bg-[#faf8f5]">
      <Hero />
      <CategoryCollectionSection />
      <NewArrivals />

      {/* Best Seller Spotlight */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white border-y border-gold-500/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 mb-2 block">
              Customer Favorite
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 mb-4">
              Best Seller Spotlight
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto" />
          </div>

          {bestSellerProduct ? (
            <ProductDetails productId={bestSellerProduct._id} />
          ) : (
            <div className="text-center py-12 text-slate-500 font-serif">
              Loading best seller item...
            </div>
          )}
        </div>
      </section>

      {/* Featured Collection Spotlight */}
      <div className="container mx-auto px-4 lg:px-8 py-16 md:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 mb-2 block">
            Featured Lighting
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">
            Royal Chandeliers & Jhomars
          </h2>
          <p className="text-slate-600 text-sm">
            Illuminate your home with our most exquisite crystal and brass light fixtures.
          </p>
        </div>

        <ProductGrid products={products} loading={loading} error={error} />
      </div>

      <FeaturedCollection />
      <FeaturesSection />
    </div>
  );
};

export default Home;
