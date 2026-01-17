import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { FaStar } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find(
        (item) => item.id === Number(id)
    );

    if (!product) {
        return <div className="p-6">Product not found</div>;
    }

    const discount = Math.round(
        ((product.originalPrice - product.price) /
            product.originalPrice) *
        100
    );
    const { addToCart } = useCart();

    return (
        <div className="max-w-6xl mx-auto p-6 bg-white mt-4 rounded shadow">
            <div className="grid md:grid-cols-2 gap-6">
                {/* Image */}
                <div className="flex justify-center">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="h-[400px] object-contain"
                    />
                </div>

                {/* Details */}
                <div>
                    <h1 className="text-2xl font-semibold">
                        {product.title}
                    </h1>

                    <div className="flex items-center gap-2 mt-2">
                        <span className="bg-green-600 text-white text-sm px-2 py-1 rounded flex items-center gap-1">
                            {product.rating} <FaStar />
                        </span>
                    </div>

                    {/* ✅ PRICE SECTION (REPLACED AS REQUESTED) */}
                    <div className="mt-4">
                        {/* Original price → main */}
                        <span className="text-3xl font-bold">
                            ₹{product.originalPrice}
                        </span>

                        {/* Discounted price → crossed */}
                        <span className="line-through text-gray-400 ml-3">
                            ₹{product.price}
                        </span>

                        <span className="text-green-600 ml-3">
                            {discount}% off
                        </span>
                    </div>

                    <button
                        onClick={() => addToCart(product)}
                        className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded font-semibold"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;
