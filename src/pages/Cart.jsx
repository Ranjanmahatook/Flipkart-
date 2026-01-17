import { useCart } from "../context/CartContext";

const Cart = () => {
  const {
    cart,
    increaseQty,
    decreaseQty,
    removeFromCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="p-6 text-center text-xl">
        Your cart is empty
      </div>
    );
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">
        My Cart
      </h1>

      {cart.map((item) => (
        <div
          key={item.id}
          className="bg-white p-4 rounded shadow mb-4 flex justify-between items-center"
        >
          <div className="flex items-center gap-4">
            <img
              src={item.image}
              alt={item.title}
              className="h-20 object-contain"
            />
            <div>
              <h3 className="font-medium">
                {item.title}
              </h3>
             <p className="text-sm">
  <span className="font-semibold">
    ₹{item.originalPrice}
  </span>
  <span className="line-through text-gray-400 ml-2">
    ₹{item.price}
  </span>
</p>

            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => decreaseQty(item.id)}
              className="px-3 py-1 border rounded"
            >
              -
            </button>
            <span>{item.qty}</span>
            <button
              onClick={() => increaseQty(item.id)}
              className="px-3 py-1 border rounded"
            >
              +
            </button>
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="text-right text-xl font-semibold mt-6">
        Total: ₹{total}
      </div>
    </div>
  );
};

export default Cart;
