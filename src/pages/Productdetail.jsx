
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import Navbar from "../components/Navbar";
import Productdata from "../datas/Productdata";
import { useCart } from "../context/CartcContext";

const Productdetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useCart();

  const product = Productdata.find((item) => String(item.id) === id);

  // Get related products from the same category
  const relatedProducts = Productdata
    .filter(
      (item) =>
        item.category === product?.category &&
        item.id !== product?.id
    )
    .slice(0, 8);

  if (!product) {
    return (
      <>
        <Navbar />

        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F7F2] px-5 text-center">

          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            Product Not Found
          </h1>

          <button
            onClick={() => navigate("/products")}
            className="mt-5 rounded-lg bg-[#8BEA20] px-6 py-3 text-sm font-bold transition hover:bg-[#75d414] sm:text-base"
          >
            Back to Products
          </button>

        </div>
      </>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    alert("Product added to cart!");
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/cart");
  };

  const getVariantLabel = () => {
    if (product.category === "merch") {
      return "Design / Colour";
    }

    if (product.category === "shoes") {
      return "Colour";
    }

    return "Flavour";
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen w-full overflow-hidden bg-[#F5F7F2] px-4 py-7 sm:px-6 sm:py-9 md:px-12 md:py-10">

        <div className="mx-auto max-w-6xl">

          {/* BACK TO PRODUCTS */}
          <button
            onClick={() => navigate("/products")}
            className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-700 transition hover:text-black sm:mb-8 sm:text-base"
          >
            <ArrowLeft size={19} />
            Back to Products
          </button>

          {/* MAIN PRODUCT DETAILS */}
          <div className="grid min-w-0 gap-6 rounded-2xl bg-white p-4 shadow-sm sm:gap-8 sm:p-6 md:grid-cols-2 md:gap-10 md:p-8 lg:p-10">

            {/* PRODUCT IMAGE */}
            <div className="flex min-h-[260px] items-center justify-center rounded-xl bg-[#FAFAFA] p-4 sm:min-h-[350px] sm:p-6 md:min-h-[400px]">

              <img
                src={product.image}
                alt={product.name}
                className="max-h-[300px] w-full object-contain sm:max-h-[400px]"
              />

            </div>

            {/* PRODUCT INFORMATION */}
            <div className="flex min-w-0 flex-col justify-center">

              {/* CATEGORY */}
              <p className="mb-3 w-fit rounded-full bg-[#8BEA20]/20 px-3 py-1.5 text-xs font-bold capitalize text-gray-800 sm:px-4 sm:py-2 sm:text-sm">
                {product.category}
              </p>

              {/* PRODUCT NAME */}
              <h1 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl md:text-4xl">
                {product.name}
              </h1>

              {/* PRODUCT PRICE */}
              <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">

                <span className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  ₹{product.offerPrice}
                </span>

                {product.price > product.offerPrice && (
                  <>
                    <span className="text-base text-gray-400 line-through sm:text-lg">
                      ₹{product.price}
                    </span>

                    <span className="rounded-md bg-[#8BEA20]/20 px-2.5 py-1 text-xs font-bold text-green-800 sm:px-3 sm:text-sm">
                      {product.discount}% OFF
                    </span>
                  </>
                )}

              </div>

              {/* PRODUCT DETAILS */}
              <div className="my-5 space-y-3 border-y border-gray-200 py-5 text-sm leading-6 text-gray-700 sm:my-6 sm:py-5 sm:text-base">

                {product.weight && (
                  <p>
                    <span className="font-bold">Weight / Size:</span>{" "}
                    {product.weight}
                  </p>
                )}

                {product.type && (
                  <p>
                    <span className="font-bold">Type:</span> {product.type}
                  </p>
                )}

                {product.flavour && (
                  <p>
                    <span className="font-bold">{getVariantLabel()}:</span>{" "}
                    {product.flavour}
                  </p>
                )}

              </div>

              {/* PRODUCT DESCRIPTION */}
              <h2 className="mb-2 text-lg font-bold text-gray-900 sm:text-xl">
                Product Description
              </h2>

              <p className="mb-6 text-sm leading-7 text-gray-600 sm:mb-8 sm:text-base">
                {product.description ||
                  `Explore ${product.name} from Potential. Check the product details and choose the option that suits your needs.`}
              </p>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">

                <button
                  onClick={handleAddToCart}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-[#8BEA20] px-4 py-3.5 text-sm font-bold text-gray-900 transition hover:bg-[#8BEA20]/20 sm:py-4 sm:text-base"
                >
                  <ShoppingCart size={19} />
                  ADD TO CART
                </button>

                <button
                  onClick={handleBuyNow}
                  className="flex-1 rounded-lg bg-[#8BEA20] px-4 py-3.5 text-sm font-bold text-gray-900 transition hover:bg-[#75d414] sm:py-4 sm:text-base"
                >
                  BUY NOW
                </button>

              </div>

            </div>
          </div>

          {/* RELATED PRODUCTS */}
          {relatedProducts.length > 0 && (
            <section className="mt-12 sm:mt-16">

              <h2 className="mb-6 text-xl font-bold text-gray-900 sm:mb-8 sm:text-2xl">
                You May Also Like
              </h2>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6">

                {relatedProducts.map((item) => (

                  <div
                    key={item.id}
                    className="flex min-w-0 flex-col overflow-hidden rounded-xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                  >

                    {/* RELATED PRODUCT IMAGE */}
                    <div className="flex h-32 items-center justify-center bg-white p-2 sm:h-48 sm:p-4 md:h-56">

                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />

                    </div>

                    {/* RELATED PRODUCT INFORMATION */}
                    <div className="flex flex-1 flex-col p-3 sm:p-4">

                      <p className="mb-1.5 text-[10px] capitalize text-gray-500 sm:mb-2 sm:text-sm">
                        {item.category}
                      </p>

                      <h3 className="mb-2 line-clamp-2 min-h-[36px] text-xs font-bold leading-5 text-gray-900 sm:mb-3 sm:text-base">
                        {item.name}
                      </h3>

                      {/* PRICE */}
                      <div className="mb-3 flex flex-wrap items-center gap-1.5 sm:mb-4 sm:gap-2">

                        <span className="text-sm font-bold text-gray-900 sm:text-lg">
                          ₹{item.offerPrice}
                        </span>

                        {item.price > item.offerPrice && (
                          <span className="text-[10px] text-gray-400 line-through sm:text-sm">
                            ₹{item.price}
                          </span>
                        )}

                      </div>

                      {/* VIEW DETAILS */}
                      <button
                        onClick={() => navigate(`/products/${item.id}`)}
                        className="mt-auto w-full rounded-lg bg-[#8BEA20] px-2 py-2.5 text-[10px] font-bold text-gray-900 transition hover:bg-[#75d414] sm:px-4 sm:py-3 sm:text-sm"
                      >
                        VIEW DETAILS
                      </button>

                    </div>
                  </div>

                ))}

              </div>
            </section>
          )}

        </div>
      </div>
    </>
  );
};

export default Productdetails;
