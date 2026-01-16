import { categories } from "../../data/categories";

const Categories = () => {
  return (
    <div className="bg-white py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="flex flex-col items-center text-sm cursor-pointer"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-16 h-16 object-contain"
            />
            <span className="mt-2 font-medium">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
