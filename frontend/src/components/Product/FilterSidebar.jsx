import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FiSliders, FiCheck, FiX } from "react-icons/fi";
import { formatPrice } from "../../utils/formatPrice";

const DEFAULT_MAX_PRICE = 150000;

const FilterSidebar = ({ onClose }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [filter, setFilter] = useState({
    category: "",
    collections: "",
    color: "",
    material: [],
    brand: [],
    minPrice: 0,
    maxPrice: DEFAULT_MAX_PRICE,
  });
  const [priceRange, setPriceRange] = useState([0, DEFAULT_MAX_PRICE]);

  const categories = [
    "Chandeliers & Jhomar",
    "Fancy Tables",
    "Luxury Lamps & Lighting",
    "Wall Decor & Mirrors",
    "Decorative Vases & Accents",
  ];

  const collections = [
    "Modern Royal Collection",
    "Living Room Luxury",
    "Dining Elegance",
    "Executive Decor",
  ];

  const materials = [
    "K9 Crystal & Electroplated Brass",
    "Natural Italian Marble & Stainless Steel",
    "Solid Brass & Stained Glass",
    "Electroplated Steel",
    "Acrylic & Anodized Aluminum",
    "Premium Ceramic",
  ];

  const brands = [
    "Hadi Luxury Lighting",
    "Hadi Heritage",
    "Hadi Home Furniture",
    "Hadi Luminaires",
    "Hadi Wall Art",
    "Hadi Accents",
  ];

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    setFilter({
      category: params.category || "",
      collections: params.collection || "",
      color: params.color || "",
      material: params.material ? params.material.split(",") : [],
      brand: params.brand ? params.brand.split(",") : [],
      minPrice: params.minPrice || 0,
      maxPrice: params.maxPrice || DEFAULT_MAX_PRICE,
    });
    setPriceRange([0, params.maxPrice || DEFAULT_MAX_PRICE]);
  }, [searchParams]);

  const handleCheckboxChange = (e) => {
    const { name, value, checked } = e.target;
    const newFilters = { ...filter };

    if (checked) {
      newFilters[name] = [...(newFilters[name] || []), value];
    } else {
      newFilters[name] = newFilters[name].filter((item) => item !== value);
    }

    setFilter(newFilters);
    updateURLParams(newFilters);
  };

  const handleSingleSelect = (name, value) => {
    const newValue = filter[name] === value ? "" : value;
    const newFilters = { ...filter, [name]: newValue };
    setFilter(newFilters);
    updateURLParams(newFilters);
  };

  const handlePriceChange = (e) => {
    const newPrice = e.target.value;
    setPriceRange([0, newPrice]);
    const newFilters = { ...filter, minPrice: 0, maxPrice: newPrice };
    setFilter(newFilters);
    updateURLParams(newFilters);
  };

  const updateURLParams = (newFilters) => {
    const params = new URLSearchParams();
    Object.keys(newFilters).forEach((key) => {
      if (Array.isArray(newFilters[key]) && newFilters[key].length > 0) {
        params.append(key, newFilters[key].join(","));
      } else if (newFilters[key]) {
        params.append(key, newFilters[key]);
      }
    });
    setSearchParams(params);
    navigate(`?${params.toString()}`);
  };

  const clearAll = () => {
    setFilter({
      category: "",
      collections: "",
      color: "",
      material: [],
      brand: [],
      minPrice: 0,
      maxPrice: DEFAULT_MAX_PRICE,
    });
    setPriceRange([0, DEFAULT_MAX_PRICE]);
    navigate(window.location.pathname);
  };

  const activeFilterCount =
    (filter.category ? 1 : 0) +
    (filter.collections ? 1 : 0) +
    filter.material.length +
    filter.brand.length +
    (Number(priceRange[1]) < DEFAULT_MAX_PRICE ? 1 : 0);

  const FilterSection = ({ title, children }) => (
    <div className="mb-6 pb-5 border-b border-gold-500/10 last:border-0 last:pb-0 last:mb-0">
      <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3.5 font-serif">
        {title}
      </h4>
      {children}
    </div>
  );

  const PillOption = ({ label, active, onClick }) => (
    <button
      type="button"
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
        active
          ? "bg-gold-500 border-gold-500 text-slate-950 shadow-sm"
          : "bg-white border-gold-500/20 text-slate-700 hover:border-gold-500 hover:text-gold-700"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex h-full flex-col bg-white rounded-2xl border border-gold-500/20 shadow-luxury p-5">
      {/* Header */}
      <div className="flex flex-shrink-0 justify-between items-center pb-4 border-b border-gold-500/20">
        <div className="flex items-center gap-2 text-slate-900">
          <FiSliders className="h-4 w-4 text-gold-600" />
          <h3 className="text-base font-serif font-bold">Filter Collection</h3>
          {activeFilterCount > 0 && (
            <span className="ml-1 inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded-full bg-gold-500 text-slate-950 text-[10px] font-bold">
              {activeFilterCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {activeFilterCount > 0 && (
            <button
              onClick={clearAll}
              className="text-xs font-semibold text-gold-700 hover:text-slate-900 underline-offset-2 hover:underline"
            >
              Reset
            </button>
          )}
          {onClose && (
            <button
              onClick={onClose}
              aria-label="Close filters"
              className="lg:hidden text-gray-500 hover:text-gray-800 p-1 -m-1"
            >
              <FiX className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto pt-5 space-y-4">
        {/* Category Filter */}
        <FilterSection title="Categories">
          <div className="flex flex-col space-y-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleSingleSelect("category", cat)}
                className={`text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  filter.category === cat
                    ? "bg-gold-500/15 text-gold-700 font-bold border-l-2 border-gold-500"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FilterSection>

        {/* Collection Filter */}
        <FilterSection title="Collections">
          <div className="flex flex-wrap gap-2">
            {collections.map((col) => (
              <PillOption
                key={col}
                label={col}
                active={filter.collections === col}
                onClick={() => handleSingleSelect("collections", col)}
              />
            ))}
          </div>
        </FilterSection>

        {/* Material Filter */}
        <FilterSection title="Material & Craftsmanship">
          <div className="space-y-2">
            {materials.map((mat) => (
              <label
                key={mat}
                className="flex items-center space-x-2.5 cursor-pointer group text-xs"
              >
                <input
                  type="checkbox"
                  name="material"
                  value={mat}
                  checked={filter.material.includes(mat)}
                  onChange={handleCheckboxChange}
                  className="h-3.5 w-3.5 text-gold-600 focus:ring-gold-500 border-gray-300 rounded"
                />
                <span className="text-slate-700 group-hover:text-slate-900 leading-tight">
                  {mat}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Brand Filter */}
        <FilterSection title="Brand Line">
          <div className="space-y-2">
            {brands.map((b) => (
              <label
                key={b}
                className="flex items-center space-x-2.5 cursor-pointer group text-xs"
              >
                <input
                  type="checkbox"
                  name="brand"
                  value={b}
                  checked={filter.brand.includes(b)}
                  onChange={handleCheckboxChange}
                  className="h-3.5 w-3.5 text-gold-600 focus:ring-gold-500 border-gray-300 rounded"
                />
                <span className="text-slate-700 group-hover:text-slate-900">
                  {b}
                </span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Price Filter */}
        <FilterSection title="Price Range (PKR)">
          <div className="px-1">
            <div className="flex justify-between items-baseline mb-3">
              <span className="text-xs text-gray-500">Up to</span>
              <span className="text-sm font-bold text-gold-700">
                {formatPrice(priceRange[1])}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max={DEFAULT_MAX_PRICE}
              step="2500"
              value={priceRange[1]}
              onChange={handlePriceChange}
              className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold-600"
            />
            <div className="flex justify-between mt-2 text-[10px] text-gray-400">
              <span>{formatPrice(0)}</span>
              <span>{formatPrice(DEFAULT_MAX_PRICE)}</span>
            </div>
          </div>
        </FilterSection>
      </div>
    </div>
  );
};

export default FilterSidebar;
