
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  CreditCard,
  Banknote,
  Smartphone,
  MapPin,
  CheckCircle2,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { useCart } from "../context/CartcContext";

const Payment = () => {
  const navigate = useNavigate();

  const { cartItems, clearCart } = useCart();

  const [deliveryData, setDeliveryData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");

  // Reusable input styling
  const inputStyle =
    "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-300 focus:border-[#8BEA20] focus:ring-2 focus:ring-[#8BEA20]/20";

  // PRICE CALCULATION
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.offerPrice ?? item.price) * item.quantity,
    0
  );

  const deliveryCharge = subtotal >= 1000 ? 0 : 50;
  const totalAmount = subtotal + deliveryCharge;

  // HANDLE INPUT CHANGES
  const handleChange = (e) => {
    setDeliveryData({
      ...deliveryData,
      [e.target.name]: e.target.value,
    });
  };

  // PLACE ORDER
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    try {
      // Get currently logged-in user
      const activeUser = JSON.parse(localStorage.getItem("isActive"));

      if (!activeUser?.UserEmail) {
        alert("Please log in before placing an order.");
        navigate("/login");
        return;
      }

      // Separate order history for each user
      const ordersKey = `orders_${activeUser.UserEmail.toLowerCase()}`;

      const existingOrders = JSON.parse(
        localStorage.getItem(ordersKey) || "[]"
      );

      if (!Array.isArray(existingOrders)) {
        throw new Error("Invalid order history");
      }

      // Create new order
      const newOrder = {
        orderId: `POT-${Date.now()}`,
        orderDate: new Date().toISOString(),
        status: "Processing",

        customer: {
          UserName: activeUser.UserName,
          UserEmail: activeUser.UserEmail,
        },

        deliveryData: { ...deliveryData },
        paymentMethod,

        items: cartItems.map((item) => ({ ...item })),

        subtotal,
        deliveryCharge,
        totalAmount,
      };

      // Save order history
      localStorage.setItem(
        ordersKey,
        JSON.stringify([newOrder, ...existingOrders])
      );

      alert(
        `Order placed successfully!\nTotal Amount: ₹${totalAmount}\nPayment Method: ${paymentMethod.toUpperCase()}`
      );

      clearCart();
      navigate("/products");
    } catch (error) {
      console.error("Order saving failed:", error);
      alert("Unable to save your order. Please try again.");
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen w-full overflow-hidden bg-[#F5F7F2] px-4 py-8 sm:px-6 sm:py-10 md:px-12 md:py-12">
        <div className="mx-auto w-full max-w-6xl">

          {/* PAGE HEADING */}
          <div className="mb-8 sm:mb-10">
            <button
              onClick={() => navigate("/cart")}
              className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-black sm:mb-7"
            >
              <ArrowLeft size={18} />
              Back to Cart
            </button>

            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-green-700">
              Potential Store
            </p>

            <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
              CHECKOUT
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
              Complete your information and confirm your order.
            </p>
          </div>

          {/* CHECKOUT STEPS */}
          <div className="mb-8 flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-4 sm:mb-10 sm:gap-3 sm:px-5 sm:py-5">
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <CheckCircle2 className="shrink-0 text-green-600" size={19} />
              <span className="text-xs font-bold text-gray-900 sm:text-sm">
                Cart
              </span>
            </div>

            <div className="h-px min-w-2 flex-1 bg-gray-200"></div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#8BEA20] text-[10px] font-black sm:h-7 sm:w-7 sm:text-xs">
                02
              </span>
              <span className="text-xs font-bold text-gray-900 sm:text-sm">
                Checkout
              </span>
            </div>

            <div className="h-px min-w-2 flex-1 bg-gray-200"></div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-[10px] font-bold text-gray-500 sm:h-7 sm:w-7 sm:text-xs">
                03
              </span>
              <span className="hidden text-xs font-semibold text-gray-400 sm:block sm:text-sm">
                Confirmation
              </span>
            </div>
          </div>

          {/* CHECKOUT FORM */}
          <form onSubmit={handlePlaceOrder}>
            <div className="grid w-full items-start gap-6 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-8">

              {/* LEFT SIDE */}
              <div className="min-w-0 space-y-6 sm:space-y-7">

                {/* DELIVERY INFORMATION */}
                <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6 md:p-8">
                  <div className="mb-6 flex items-center gap-3 sm:mb-7 sm:gap-4">
                    <div className="shrink-0 rounded-lg bg-[#8BEA20]/20 p-2.5 sm:p-3">
                      <MapPin size={22} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 sm:text-xs">
                        Step 01
                      </p>
                      <h2 className="mt-1 text-lg font-black text-gray-900 sm:text-xl">
                        Delivery Information
                      </h2>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">

                    {/* NAME */}
                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={deliveryData.name}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                        className={inputStyle}
                      />
                    </div>

                    {/* PHONE */}
                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={deliveryData.phone}
                        onChange={handleChange}
                        placeholder="10-digit mobile number"
                        pattern="[0-9]{10}"
                        maxLength={10}
                        autoComplete="tel"
                        required
                        className={inputStyle}
                      />
                    </div>

                    {/* EMAIL */}
                    <div className="min-w-0 sm:col-span-2">
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={deliveryData.email}
                        onChange={handleChange}
                        placeholder="Enter your email address"
                        autoComplete="email"
                        required
                        className={inputStyle}
                      />
                    </div>

                    {/* ADDRESS */}
                    <div className="min-w-0 sm:col-span-2">
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Complete Address
                      </label>
                      <textarea
                        name="address"
                        value={deliveryData.address}
                        onChange={handleChange}
                        placeholder="House number, street, area..."
                        rows={3}
                        autoComplete="street-address"
                        required
                        className={`${inputStyle} resize-y`}
                      />
                    </div>

                    {/* CITY */}
                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        City
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={deliveryData.city}
                        onChange={handleChange}
                        placeholder="Enter city"
                        autoComplete="address-level2"
                        required
                        className={inputStyle}
                      />
                    </div>

                    {/* PINCODE */}
                    <div className="min-w-0">
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        PIN Code
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        value={deliveryData.pincode}
                        onChange={handleChange}
                        placeholder="6-digit PIN code"
                        pattern="[0-9]{6}"
                        maxLength={6}
                        inputMode="numeric"
                        autoComplete="postal-code"
                        required
                        className={inputStyle}
                      />
                    </div>
                  </div>
                </div>

                {/* PAYMENT METHOD */}
                <div className="rounded-xl border border-gray-200 bg-white p-4 sm:p-6 md:p-8">
                  <div className="mb-6 flex items-center gap-3 sm:mb-7 sm:gap-4">
                    <div className="shrink-0 rounded-lg bg-[#8BEA20]/20 p-2.5 sm:p-3">
                      <CreditCard size={22} />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 sm:text-xs">
                        Step 02
                      </p>
                      <h2 className="mt-1 text-lg font-black text-gray-900 sm:text-xl">
                        Payment Method
                      </h2>
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4">

                    {/* COD */}
                    <label
                      className={`flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border p-3 transition sm:gap-4 sm:p-5 ${
                        paymentMethod === "cod"
                          ? "border-[#8BEA20] bg-[#8BEA20]/5"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="shrink-0 accent-[#8BEA20]"
                      />
                      <Banknote size={23} className="shrink-0 text-gray-700" />

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-gray-900 sm:text-base">
                          Cash on Delivery
                        </p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">
                          Pay when your order arrives.
                        </p>
                      </div>

                      {paymentMethod === "cod" && (
                        <CheckCircle2 className="shrink-0 text-green-600" size={19} />
                      )}
                    </label>

                    {/* UPI */}
                    <label
                      className={`flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border p-3 transition sm:gap-4 sm:p-5 ${
                        paymentMethod === "upi"
                          ? "border-[#8BEA20] bg-[#8BEA20]/5"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="upi"
                        checked={paymentMethod === "upi"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="shrink-0 accent-[#8BEA20]"
                      />
                      <Smartphone size={23} className="shrink-0 text-gray-700" />

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-gray-900 sm:text-base">
                          UPI Payment
                        </p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">
                          Google Pay, PhonePe and Paytm.
                        </p>
                      </div>

                      {paymentMethod === "upi" && (
                        <CheckCircle2 className="shrink-0 text-green-600" size={19} />
                      )}
                    </label>

                    {/* CARD */}
                    <label
                      className={`flex min-w-0 cursor-pointer items-center gap-3 rounded-xl border p-3 transition sm:gap-4 sm:p-5 ${
                        paymentMethod === "card"
                          ? "border-[#8BEA20] bg-[#8BEA20]/5"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value="card"
                        checked={paymentMethod === "card"}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="shrink-0 accent-[#8BEA20]"
                      />
                      <CreditCard size={23} className="shrink-0 text-gray-700" />

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold text-gray-900 sm:text-base">
                          Debit / Credit Card
                        </p>
                        <p className="mt-1 text-xs leading-5 text-gray-500">
                          Visa, Mastercard and more.
                        </p>
                      </div>

                      {paymentMethod === "card" && (
                        <CheckCircle2 className="shrink-0 text-green-600" size={19} />
                      )}
                    </label>
                  </div>

                  <div className="mt-5 rounded-lg bg-gray-50 p-3 text-xs leading-6 text-gray-500 sm:mt-6 sm:p-4">
                    Payment methods are currently for demonstration. No actual
                    payment will be collected.
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE - ORDER SUMMARY */}
              <div className="h-fit min-w-0 rounded-xl border border-gray-200 bg-white p-4 sm:p-6 md:p-7 lg:sticky lg:top-24">
                <h2 className="text-xl font-black text-gray-900">
                  Order Summary
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  Review your selected products.
                </p>

                <div className="my-5 border-t border-gray-200 sm:my-6"></div>

                {/* PRODUCTS */}
                <div className="space-y-4 sm:space-y-5">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex min-w-0 items-center gap-3 sm:gap-4"
                    >
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#F5F7F2] p-2 sm:h-16 sm:w-16">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-sm font-bold text-gray-900">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          Qty: {item.quantity}
                        </p>
                      </div>

                      <p className="shrink-0 text-xs font-bold text-gray-900 sm:text-sm">
                        ₹
                        {(
                          Number(item.offerPrice ?? item.price) * item.quantity
                        ).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="my-5 border-t border-gray-200 sm:my-6"></div>

                {/* PRICE DETAILS */}
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="shrink-0 font-semibold text-gray-900">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-gray-500">Delivery Charge</span>
                    <span className="shrink-0 font-semibold text-gray-900">
                      {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                    </span>
                  </div>
                </div>

                <div className="my-5 border-t border-gray-200 sm:my-6"></div>

                {/* TOTAL */}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-bold text-gray-900 sm:text-base">
                    Total Amount
                  </span>
                  <span className="shrink-0 text-xl font-black text-gray-900 sm:text-2xl">
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* PLACE ORDER */}
                <button
                  type="submit"
                  className="mt-6 w-full rounded-lg bg-[#8BEA20] px-4 py-3.5 text-sm font-black tracking-wide text-gray-900 transition hover:bg-[#75d414] hover:shadow-md sm:mt-7 sm:py-4"
                >
                  PLACE ORDER
                </button>

                {/* SECURITY */}
                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
                  <ShieldCheck size={17} className="shrink-0 text-green-700" />
                  Secure Checkout Experience
                </div>

                <p className="mt-5 text-center text-xs leading-5 text-gray-400">
                  By placing your order, you agree to our store terms and
                  conditions.
                </p>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Payment;
