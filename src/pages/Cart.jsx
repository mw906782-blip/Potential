
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, ArrowLeft } from "lucide-react";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartcContext";

// SKELETON COMPONENT
const Skeleton = ({ className = "" }) => {
  return (
    <div className={`skeleton-wave rounded-md ${className}`} />
  );
};

// CART PRODUCT CARD
const CartProductCard = ({ item, removeFromCart }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleImageLoad = () => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 350);
  };

  const handleImageError = () => {
    setHasError(true);
    setIsLoaded(true);
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5">

      {/* PRODUCT IMAGE */}
      <div className="relative flex h-40 w-full shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#F5F7F2] sm:h-28 sm:w-28 md:h-32 md:w-32">

        {!isLoaded && (
          <Skeleton className="absolute inset-0" />
        )}

        {!hasError && (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            onLoad={handleImageLoad}
            onError={handleImageError}
            className={`h-full w-full object-contain transition-opacity duration-500 ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {hasError && (
          <span className="text-xs text-gray-400">
            Image unavailable
          </span>
        )}
      </div>

      {/* PRODUCT DETAILS */}
      <div className="min-w-0 flex-1">

        {!isLoaded ? (
          <>
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="mt-3 h-4 w-24" />
            <Skeleton className="mt-3 h-5 w-20" />
          </>
        ) : (
          <>
            <h2 className="break-words text-base font-bold text-gray-900 sm:text-lg">
              {item.name}
            </h2>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Quantity: {item.quantity}
            </p>

            <p className="mt-2 font-bold text-gray-900">
              ₹
              {Number(
                item.offerPrice ?? item.price
              ).toLocaleString("en-IN")}
            </p>
          </>
        )}

      </div>

      {/* REMOVE BUTTON */}
      <button
        onClick={() => removeFromCart(item.id)}
        className="flex w-fit items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-red-500 transition hover:bg-red-50 hover:text-red-700 sm:shrink-0 sm:text-base"
      >
        <Trash2 size={18} />
        Remove
      </button>

    </div>
  );
};

// ORDER SUMMARY SKELETON
const OrderSummarySkeleton = () => {
  return (
    <div className="h-fit w-full rounded-xl bg-white p-5 shadow-sm sm:p-6">

      <Skeleton className="h-6 w-40" />

      <div className="mt-5 flex justify-between border-b border-gray-200 pb-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-8" />
      </div>

      <div className="mt-4 flex justify-between">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-6 w-24" />
      </div>

      <Skeleton className="mt-7 h-12 w-full" />
      <Skeleton className="mt-4 h-12 w-full" />

    </div>
  );
};

const Cart = () => {
  const navigate = useNavigate();

  const { cartItems, removeFromCart, clearCart } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + Number(item.offerPrice ?? item.price) * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div className="min-h-screen w-full overflow-hidden bg-[#F5F7F2] px-4 py-8 sm:px-6 sm:py-10 md:px-12">

        {/* PAGE HEADING */}
        <h1 className="mb-6 text-2xl font-bold text-gray-900 sm:mb-8 sm:text-3xl">
          My Cart
        </h1>

        {cartItems.length === 0 ? (

          /* EMPTY CART */
          <div className="rounded-2xl bg-white px-5 py-10 text-center shadow-sm sm:p-10">

            <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
              Your cart is empty
            </h2>

            <p className="mt-3 text-sm text-gray-500 sm:text-base">
              Add some products to your cart to get started.
            </p>

            <button
              onClick={() => navigate("/products")}
              className="mt-6 w-full max-w-xs rounded-lg bg-[#8BEA20] px-6 py-3 text-sm font-bold transition hover:bg-[#75d414] sm:w-auto sm:text-base"
            >
              CONTINUE SHOPPING
            </button>

          </div>

        ) : (

          /* CART CONTENT */
          <div className="mx-auto grid w-full max-w-7xl items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8">

            {/* CART PRODUCTS */}
            <div className="min-w-0 space-y-4">

              {cartItems.map((item) => (
                <CartProductCard
                  key={item.id}
                  item={item}
                  removeFromCart={removeFromCart}
                />
              ))}

            </div>

            {/* ORDER SUMMARY */}
            <div className="h-fit w-full rounded-xl bg-white p-5 shadow-sm sm:p-6">

              <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                Order Summary
              </h2>

              {/* TOTAL ITEMS */}
              <div className="mt-5 flex items-center justify-between gap-3 border-b border-gray-200 pb-4">

                <span className="text-sm text-gray-600 sm:text-base">
                  Total Items
                </span>

                <span className="font-semibold">
                  {totalItems}
                </span>

              </div>

              {/* TOTAL PRICE */}
              <div className="mt-4 flex items-center justify-between gap-3">

                <span className="text-sm font-bold text-gray-900 sm:text-base">
                  Total Price
                </span>

                <span className="text-lg font-bold text-gray-900 sm:text-xl">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>

              </div>

              {/* CHECKOUT */}
              <button
                onClick={() => navigate("/payment")}
                className="mt-7 w-full rounded-lg bg-[#8BEA20] px-4 py-3 text-sm font-bold transition hover:bg-[#75d414] sm:py-4 sm:text-base"
              >
                PROCEED TO CHECKOUT
              </button>

              {/* CLEAR CART */}
              <button
                onClick={clearCart}
                className="mt-4 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 sm:text-base"
              >
                CLEAR CART
              </button>

            </div>

          </div>

        )}

        {/* CONTINUE SHOPPING */}
        <button
          onClick={() => navigate("/products")}
          className="mt-7 flex items-center gap-2 text-sm font-semibold text-gray-700 transition hover:text-black sm:mt-8 sm:text-base"
        >
          <ArrowLeft size={20} />
          Continue Shopping
        </button>

      </div>
    </>
  );
};

export default Cart;
