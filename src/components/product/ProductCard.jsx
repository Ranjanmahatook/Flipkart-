import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) *
      100
  );

  return (
    <div className="product-card relative">
      {/* Clickable area → product details */}
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-44 mx-auto object-contain"
        />

        <h3 className="product-title line-clamp-2">
          {product.title}
        </h3>

        <div className="flex items-center gap-2 mt-1">
          <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1">
            {product.rating} <FaStar />
          </span>
        </div>

        {/* ✅ PRICE SECTION (UPDATED AS REQUESTED) */}
        <div className="mt-2">
          {/* Original price → main */}
          <span className="product-price font-bold">
            ₹{product.originalPrice}
          </span>

          {/* Discounted price → crossed */}
          <span className="product-original line-through text-gray-400 ml-2">
            ₹{product.price}
          </span>

          <span className="text-green-600 text-sm ml-2">
            {discount}% off
          </span>
        </div>
      </Link>

      {/* ADD TO CART (no navigation) */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          addToCart(product);
        }}
        className="mt-3 w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded text-sm font-semibold"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
