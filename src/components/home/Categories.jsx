import { Link } from "react-router-dom";
import { categories } from "../../data/categories";

const Categories = () => {
  return (
    <div className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex justify-between gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products/${cat.slug}`}
              className="
                group
                flex flex-col items-center
                min-w-[90px]
                text-sm
                font-medium
                text-gray-800
                transition
                hover:text-blue-600
              "
            >
              {/* 🟦 Soft background circle + lift */}
              <div
                className="
                  w-16 h-16
                  flex items-center justify-center
                  rounded-full
                  bg-gray-50
                  shadow-sm
                  transition-all
                  duration-300
                  group-hover:shadow-md
                  group-hover:-translate-y-1
                "
              >
                {/* 🔍 Smooth image zoom */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="
                    w-12 h-12
                    object-contain
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                />
              </div>

              {/* ➖ Animated underline */}
              <span className="mt-3 relative whitespace-nowrap">
                {cat.name}
                <span
                  className="
                    absolute
                    left-1/2 -bottom-1
                    h-[2px]
                    w-0
                    bg-blue-600
                    transition-all
                    duration-300
                    group-hover:w-full
                    group-hover:left-0
                  "
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
