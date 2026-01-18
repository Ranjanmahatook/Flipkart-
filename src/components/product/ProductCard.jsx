import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  // FIXED LOGIC:
  // price = MRP
  // originalPrice = discounted price
  const discount = Math.round(
    ((product.price - product.originalPrice) / product.price) * 100
  );

  return (
    <div
      className="
        bg-white
        rounded-lg
        p-4
        transition
        duration-300
        hover:shadow-xl
        hover:-translate-y-1
        group
      "
    >
      {/* CLICKABLE PRODUCT */}
      <Link to={`/product/${product.id}`}>
        {/* IMAGE */}
        <div className="overflow-hidden rounded-md">
          <img
            src={product.image}
            alt={product.title}
            className="
              h-44
              mx-auto
              object-contain
              transition-transform
              duration-500
              ease-out
              group-hover:scale-110
            "
          />
        </div>

        {/* TITLE */}
        <h3 className="mt-3 text-sm font-medium line-clamp-2">
          {product.title}
        </h3>

        {/* RATING */}
        <div className="flex items-center gap-2 mt-1">
          <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1">
            {product.rating} <FaStar />
          </span>
        </div>

        {/* PRICE (LOGIC FIXED, DATA SAME) */}
        <div className="mt-2">
          {/* Selling Price */}
          <span className="text-base font-semibold text-gray-900">
            ₹{product.originalPrice}
          </span>

          {/* Original Price */}
          <span className="line-through text-gray-400 ml-2 text-sm">
            ₹{product.price}
          </span>

          {/* Discount */}
          {discount > 0 && (
            <span className="text-green-600 text-sm ml-2 font-medium">
              {discount}% off
            </span>
          )}
        </div>
      </Link>

      {/* ADD TO CART */}
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          addToCart(product);
        }}
        className="
          mt-3
          w-full
          bg-orange-400
          hover:bg-orange-600
          text-white
          py-2
          rounded
          text-sm
          font-semibold
        "
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
