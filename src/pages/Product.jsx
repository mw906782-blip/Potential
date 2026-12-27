
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartcContext";
import Navbar from "../components/Navbar";
import Productdata from "../datas/Productdata";
import { Heart, Search } from "lucide-react";

// Reusable skeleton block
const Skeleton = ({ className = "" }) => {
  return (
    <div className={`skeleton-wave rounded-md ${className}`} />
  );
};

// Individual product card
const ProductCard = ({ product, addToCart, navigate }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleImageLoad = () => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 350);
  };

  return (
    <div className="group flex min-h-[340px] w-full max-w-[300px] min-w-0 flex-col overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8BEA20]/60 hover:shadow-[0_10px_30px_rgba(139,234,32,0.12)] sm:min-h-[390px] sm:p-3">

      {/* IMAGE SECTION */}
      <div className="relative h-[125px] shrink-0 overflow-hidden rounded-lg bg-white sm:h-[165px] md:h-[180px]">

        {!isLoaded && !hasError && (
          <Skeleton className="absolute inset-0 z-[1] rounded-lg" />
        )}

        <button
          type="button"
          className="absolute right-1 top-1 z-10 rounded-full bg-white p-1.5 text-gray-700 shadow-sm transition hover:bg-[#8BEA20] hover:text-black sm:right-2 sm:top-2 sm:p-2"
          aria-label="Add to wishlist"
        >
          <Heart size={17} className="sm:h-[19px] sm:w-[19px]" />
        </button>

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          onLoad={handleImageLoad}
          onError={() => {
            setHasError(true);
            setIsLoaded(true);
          }}
          className={`h-full w-full object-contain transition-all duration-500 group-hover:scale-105 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* PRODUCT INFORMATION */}
      <div className="mt-2 flex min-w-0 flex-1 flex-col sm:mt-3">

        {!isLoaded && !hasError ? (
          <>
            {/* TEXT SKELETON */}
            <div className="space-y-2">
              <Skeleton className="h-3 w-[90%]" />
              <Skeleton className="h-3 w-[65%]" />
              <Skeleton className="mt-3 h-3 w-[75%]" />
              <Skeleton className="mt-3 h-4 w-[40%]" />
            </div>

            {/* BUTTON SKELETON */}
            <div className="mt-auto space-y-2 pt-3 sm:pt-4">
              <Skeleton className="h-9 w-full rounded-lg sm:h-11" />
              <Skeleton className="h-9 w-full rounded-lg sm:h-11" />
            </div>
          </>
        ) : (
          <>
            <div className="min-w-0">
              <h2 className="line-clamp-2 min-h-[36px] text-xs font-semibold leading-[18px] text-gray-900 sm:min-h-[40px] sm:text-[15px] sm:leading-5">
                {product.name}
              </h2>

              <p className="mt-1 min-h-[18px] break-words text-[10px] leading-4 text-gray-700 sm:min-h-[20px] sm:text-sm">
                {product.weight}
                {product.type && ` · ${product.type}`}
                {product.flavour && ` · ${product.flavour}`}
              </p>

              {/* PRICE */}
              <div className="mt-2 flex flex-wrap items-center gap-1.5 sm:mt-3 sm:gap-2">
                <span className="text-xs font-bold text-gray-900 sm:text-sm">
                  ₹{product.offerPrice}
                </span>

                {product.discount > 0 && (
                  <>
                    <span className="text-[10px] text-gray-400 line-through sm:text-xs">
                      ₹{product.price}
                    </span>

                    <span className="text-[10px] font-semibold text-green-600 sm:text-xs">
                      {product.discount}% off
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* REAL BUTTONS */}
            <div className="mt-auto pt-3 sm:pt-4">
              <button
                onClick={() => {
                  addToCart(product);
                  alert("Product added to cart!");
                }}
                className="w-full rounded-lg bg-[#8BEA20] py-2.5 text-[10px] font-bold text-gray-900 transition duration-300 hover:bg-[#75d414] sm:py-3 sm:text-sm"
              >
                ADD TO CART
              </button>

              <button
                onClick={() => navigate(`/products/${product.id}`)}
                className="mt-2 w-full rounded-lg border border-gray-300 py-2.5 text-[10px] font-bold text-gray-800 transition duration-300 hover:border-[#8BEA20] hover:bg-[#8BEA20]/10 sm:py-3 sm:text-sm"
              >
                VIEW DETAILS
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const Product = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get("category") || "all"
  );

  useEffect(() => {
    setSelectedCategory(searchParams.get("category") || "all");
  }, [searchParams]);

  const filteredProducts = Productdata.filter((product) => {
    const searchValue = searchTerm.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchValue) ||
      product.category.toLowerCase().includes(searchValue) ||
      (product.weight || "").toLowerCase().includes(searchValue) ||
      (product.type || "").toLowerCase().includes(searchValue) ||
      (product.flavour || "").toLowerCase().includes(searchValue);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <div className="min-h-screen w-full overflow-hidden bg-[#F5F7F2] px-4 py-7 sm:px-6 sm:py-9 md:px-12 md:py-10">

        {/* HEADING AND FILTERS */}
        <div className="mb-7 flex flex-col gap-5 lg:mb-8 lg:flex-row lg:items-center lg:justify-between">

          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#65B515] sm:text-sm sm:tracking-[4px]">
              Potential Store
            </p>

            <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl">
              Our Products<span className="text-[#8BEA20]">.</span>
            </h1>
          </div>

          {/* CATEGORY AND SEARCH */}
          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition-all duration-300 hover:border-[#8BEA20] focus:border-[#8BEA20] focus:shadow-[0_0_0_3px_rgba(139,234,32,0.15)] sm:flex-1 lg:w-[190px] lg:flex-none"
            >
              <option value="all">All Categories</option>
              <option value="protein">Protein</option>
              <option value="creatine">Creatine</option>
              <option value="preworkout">Pre-Workout</option>
              <option value="meal">Meal & Nutrition</option>
              <option value="merch">Merchandise</option>
              <option value="shoes">Shoes</option>
            </select>

            <div className="group flex w-full min-w-0 items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-3 transition-all duration-300 hover:border-[#8BEA20] hover:shadow-md focus-within:border-[#8BEA20] focus-within:shadow-[0_0_0_3px_rgba(139,234,32,0.15)] sm:flex-1 lg:max-w-[350px]">

              <Search
                size={20}
                className="shrink-0 text-gray-400 transition-colors group-focus-within:text-[#65B515]"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full min-w-0 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>

        {/* PRODUCT COUNT */}
        <p className="mb-4 text-xs text-gray-500 sm:mb-5 sm:text-sm">
          Showing {filteredProducts.length} products
        </p>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-2 justify-items-center gap-3 sm:gap-5 md:grid-cols-3 md:gap-6 xl:grid-cols-4">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              navigate={navigate}
            />
          ))}

        </div>

        {/* NO SEARCH RESULTS */}
        {filteredProducts.length === 0 && (
          <div className="py-12 text-center sm:py-16">
            <Search size={35} className="mx-auto mb-3 text-gray-400" />

            <h2 className="text-lg font-semibold text-gray-800 sm:text-xl">
              No products found
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Try another product name or category.
            </p>
          </div>
        )}

      </div>
    </>
  );
};

export default Product;
