import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) *
      100
  );

  return (
    <Link
      to={`/product/${product.id}`}
      className="bg-white p-4 rounded shadow hover:shadow-lg transition"
    >
      <img
        src={product.image}
        alt={product.title}
        className="h-48 mx-auto object-contain"
      />

      <h3 className="mt-3 text-sm font-medium line-clamp-2">
        {product.title}
      </h3>

      <div className="flex items-center gap-2 mt-1">
        <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded flex items-center gap-1">
          {product.rating} <FaStar />
        </span>
      </div>

      <div className="mt-2">
        <span className="text-lg font-bold">₹{product.price}</span>
        <span className="line-through text-gray-400 text-sm ml-2">
          ₹{product.originalPrice}
        </span>
        <span className="text-green-600 text-sm ml-2">
          {discount}% off
        </span>
      </div>
    </Link>
  );
};

export default ProductCard;
