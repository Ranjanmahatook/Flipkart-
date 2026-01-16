import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
    const { cart } = useCart();

    return (
        <nav className="bg-blue-700 px-8 py-3 flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="text-white text-xl font-bold">
                Flipkart
            </Link>

            {/* Search */}
            <div className="flex-1 mx-6 flex justify-center">
                <div className="relative">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    <input
                        type="text"
                        placeholder="Search for products, brands and more"
                        className="
                          pl-10 pr-4 py-2
                          rounded outline-none
                          bg-gray-800 text-white placeholder-gray-400
                          w-[18ch] md:w-[50ch]
                          focus:w-[55ch]
                          transition-all duration-300 ease-in-out
                          focus:ring-2 focus:ring-yellow-400
                        "
                    />
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6 text-white">
                <Link to="/login" className="flex items-center gap-2">
                    <FaUser />
                    Login
                </Link>

                <Link to="/cart" className="relative flex items-center gap-1">
                    <FaShoppingCart size={20} />
                    <span>Cart</span>

                    {cart.length > 0 && (
                        <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                            {cart.reduce((sum, item) => sum + item.qty, 0)}
                        </span>
                    )}
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
