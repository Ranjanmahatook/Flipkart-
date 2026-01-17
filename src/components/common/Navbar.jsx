import { Link } from "react-router-dom";
import { FaShoppingCart, FaUser } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
    const { cart } = useCart();

    return (
        <nav className="sticky top-0 z-50 bg-gradient-to-r from-blue-800 to-blue-700 shadow-md">
            <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
                {/* Logo */}
                <Link
                    to="/"
                    className="flex items-center gap-2 text-white hover:opacity-90 transition"
                >
                    <img
                        src="/images/flipkart-logo.png"
                        alt="Flipkart Logo"
                        className="h-8 w-auto"
                    />
                    <span className="text-xl font-bold italic tracking-wide">
                        Flipkart
                    </span>
                </Link>


                {/* Search */}
                <div className="flex-1 mx-6 flex justify-center">
                    <div className="relative w-full max-w-xl">
                        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Search for products, brands and more"
                            className="
                w-full
                pl-11 pr-4 py-2.5
                rounded-full
                bg-white/95
                text-gray-800 placeholder-gray-500
                outline-none
                transition-all duration-300
                focus:ring-2 focus:ring-yellow-400
                focus:bg-white
              "
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-6 text-white text-sm font-medium">
                    <Link
                        to="/login"
                        className="flex items-center gap-2 hover:text-yellow-300 transition"
                    >
                        <FaUser />
                        Login
                    </Link>

                    <Link
                        to="/cart"
                        className="relative flex items-center gap-2 hover:text-yellow-300 transition"
                    >
                        <FaShoppingCart size={18} />
                        <span>Cart</span>

                        {cart.length > 0 && (
                            <span className="
                absolute -top-2 -right-3
                bg-red-500 text-white text-xs
                rounded-full w-5 h-5
                flex items-center justify-center
                shadow
              ">
                                {cart.reduce((sum, item) => sum + item.qty, 0)}
                            </span>
                        )}
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
