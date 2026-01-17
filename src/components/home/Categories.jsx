import { Link } from "react-router-dom";
import { categories } from "../../data/categories";

const Categories = () => {
  return (
    <div className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/products/${cat.slug}`}
            className="
              group
              flex flex-col items-center
              text-sm font-medium
              text-gray-800
              cursor-pointer
              transition-colors duration-200
              hover:text-blue-600
            "
          >
            <div
              className="
                w-16 h-16
                flex items-center justify-center
                rounded-full
                transition-transform duration-300
                group-hover:scale-110
              "
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-14 h-14 object-contain"
              />
            </div>

            <span
              className="
                mt-2
                relative
                after:absolute after:left-0 after:-bottom-1
                after:h-[2px] after:w-0
                after:bg-blue-600
                after:transition-all after:duration-300
                group-hover:after:w-full
              "
            >
              {cat.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Categories;
