import Navbar from "./components/common/Navbar";
import Categories from "./components/home/Categories";
import AppRoutes from "./routes/AppRoutes";
import Footer from "./components/common/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Categories />
      <AppRoutes />
      <Footer />
    </>
  );
}

export default App;
