import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiLoader, FiAlertCircle, FiHeart } from 'react-icons/fi'
import { toast } from 'sonner'
import { formatPrice } from '../../utils/formatPrice'

const ProductGrid = ({ products, loading, error }) => {
  const [wishlistItems, setWishlistItems] = useState([])

  const toggleWishlist = (productId) => {
    if (wishlistItems.includes(productId)) {
      setWishlistItems(wishlistItems.filter(id => id !== productId))
      toast.success('Removed from wishlist')
    } else {
      setWishlistItems([...wishlistItems, productId])
      toast.success('Added to wishlist')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[300px] py-12">
        <div className="flex flex-col items-center text-gold-600">
          <FiLoader className="animate-spin h-10 w-10 mb-4" />
          <p className="text-sm font-medium text-slate-700">Loading Hadi Decor Collection...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[300px] py-12">
        <div className="flex flex-col items-center text-red-500 max-w-md text-center">
          <FiAlertCircle className="h-10 w-10 mb-4" />
          <p className="text-base mb-4 font-serif">Error loading items: {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-6 py-2.5 bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-full transition-colors shadow-md"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[300px] py-12">
        <div className="text-center bg-white p-8 rounded-2xl border border-gold-500/20 max-w-md shadow-luxury">
          <p className="text-slate-700 font-serif text-lg mb-2">No Items Found</p>
          <p className="text-xs text-gray-500 mb-6">Try clearing filters or search terms.</p>
          <Link 
            to="/collections/all" 
            className="inline-block px-6 py-3 bg-slate-900 hover:bg-gold-600 text-white hover:text-slate-950 font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-md"
          >
            Browse All Collection
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
      {products.map((product) => {
        const displayPrice = product.discountPrice || product.price;
        const hasDiscount = product.discountPrice && product.discountPrice < product.price;

        return (
          <div key={product._id} className="group relative">
            {/* Wishlist Button */}
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                toggleWishlist(product._id)
              }}
              className="absolute top-3 right-3 z-10 p-2.5 bg-[#0f141d]/80 backdrop-blur-md rounded-full shadow-md border border-gold-500/20 hover:border-gold-500 transition-colors"
              aria-label={wishlistItems.includes(product._id) ? "Remove from wishlist" : "Add to wishlist"}
            >
              <FiHeart 
                className={`h-4 w-4 ${wishlistItems.includes(product._id) ? 'text-red-500 fill-red-500' : 'text-gold-300'}`} 
              />
            </button>

            <Link 
              to={`/product/${product._id}`} 
              className="block outline-none rounded-2xl"
            >
              <div className="bg-white rounded-2xl overflow-hidden border border-gold-500/15 shadow-luxury hover:border-gold-500/50 hover:shadow-gold-glow transition-all duration-300 flex flex-col h-full">
                {/* Product Image */}
                <div className="relative aspect-[4/5] bg-slate-100 overflow-hidden">
                  <img 
                    src={product.images[0]?.url || '/placeholder-product.jpg'} 
                    alt={product.images[0]?.altText || product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    loading="lazy"
                  />
                  
                  {/* Category Tag */}
                  {product.category && (
                    <div className="absolute top-3 left-3 bg-[#0f141d]/90 text-gold-300 text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full backdrop-blur-sm border border-gold-500/20">
                      {product.category}
                    </div>
                  )}

                  {/* Sale Badge */}
                  {hasDiscount && (
                    <div className="absolute bottom-3 left-3 bg-red-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md">
                      Special Offer
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-slate-900 font-serif font-bold text-base line-clamp-2 mb-2 group-hover:text-gold-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-1 mb-3">
                      {product.collections || "Hadi Decor Collection"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gold-500/10 mt-auto">
                    <div className="flex items-baseline gap-2">
                      <span className="text-gold-700 font-bold text-base">
                        {formatPrice(displayPrice)}
                      </span>
                      {hasDiscount && (
                        <span className="text-xs text-gray-400 line-through">
                          {formatPrice(product.price)}
                        </span>
                      )}
                    </div>

                    {product.rating ? (
                      <div className="flex items-center text-xs font-semibold text-slate-700 bg-gold-500/10 px-2 py-0.5 rounded-full border border-gold-500/20">
                        <span className="text-amber-500 mr-1">★</span>
                        {product.rating.toFixed(1)}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )
      })}
    </div>
  )
}

export default ProductGrid