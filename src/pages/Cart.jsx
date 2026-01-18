import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-gray-500 text-lg">
        Your cart is empty
      </div>
    );
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Cart Items */}
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-semibold text-gray-800">
          Shopping Cart
        </h1>

        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white border rounded-lg p-4 flex gap-4"
          >
            {/* Product Image */}
            <img
              src={item.image}
              alt={item.title}
              className="h-24 w-24 object-contain border rounded"
            />

            {/* Product Info */}
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">
                {item.title}
              </h3>

              <p className="text-sm mt-1">
                <span className="text-gray-400 line-through mr-2">
                  ₹{item.originalPrice}
                </span>
                <span className="text-green-600 font-semibold">
                  ₹{item.price}
                </span>
              </p>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={() => decreaseQty(item.id)}
                  className="h-8 w-8 border rounded hover:bg-gray-100"
                >
                  −
                </button>

                <span className="min-w-[24px] text-center">
                  {item.qty}
                </span>

                <button
                  onClick={() => increaseQty(item.id)}
                  className="h-8 w-8 border rounded hover:bg-gray-100"
                >
                  +
                </button>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="ml-6 text-sm text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>

            {/* Item Total */}
            <div className="text-right font-medium text-gray-800">
              ₹{item.price * item.qty}
            </div>
          </div>
        ))}
      </div>

      {/* Order Summary */}
      <div className="bg-white border rounded-lg p-6 h-fit">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Order Summary
        </h2>

        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Subtotal</span>
          <span>₹{total}</span>
        </div>

        <div className="flex justify-between text-sm text-gray-600 mb-4">
          <span>Shipping</span>
          <span className="text-green-600">Free</span>
        </div>

        <div className="border-t pt-4 flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>₹{total}</span>
        </div>

        <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
