import { useParams, useSearchParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/product/ProductCard";

const ITEMS_PER_PAGE = 4;

const Products = () => {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Number(searchParams.get("page")) || 1;

  // Filter by category
  const filteredProducts = products.filter(
    (p) => p.category === category
  );

  // Pagination logic
  const totalPages = Math.ceil(
    filteredProducts.length / ITEMS_PER_PAGE
  );

  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    start,
    start + ITEMS_PER_PAGE
  );

  return (
    <div className="max-w-7xl mx-auto p-4">
      <h1 className="text-2xl font-semibold capitalize mb-4">
        {category}
      </h1>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {paginatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-2 mt-6">
        {Array.from({ length: totalPages }).map(
          (_, index) => (
            <button
              key={index}
              onClick={() =>
                setSearchParams({ page: index + 1 })
              }
              className={`px-4 py-2 border rounded ${
                page === index + 1
                  ? "bg-blue-600 text-white"
                  : "bg-white"
              }`}
            >
              {index + 1}
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default Products;
