import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";

function Home() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // ✅ NEW
  const [cartCount, setCartCount] = useState(0);

  // ✅ NEW - load cart count once when home opens
  useEffect(() => {
    axios
      .get("http://localhost:9090/api/cart/items/count", { withCredentials: true })
      .then((res) => setCartCount(res.data.count))
      .catch(() => setCartCount(0));
  }, []);

  const fetchByCategory = (catId) => {
    setSelectedCategory(catId);

    axios
      .get(`http://localhost:9090/api/products/category/${catId}`, {
        withCredentials: true,
      })
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  };

  const searchProducts = (query) => {
    if (!query) return;

    axios
      .get(`http://localhost:9090/api/products/search?name=${query}`, {
        withCredentials: true,
      })
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  };

  return (
    <div className="home-container">
      {/* ✅ pass cartCount */}
      <Navbar onSearch={searchProducts} cartCount={cartCount} />

      {!selectedCategory && products.length === 0 && (
        <div className="category-container">
          <div className="category-card" onClick={() => fetchByCategory(1)}>👕 Shirts</div>
          <div className="category-card" onClick={() => fetchByCategory(2)}>👖 Pants</div>
          <div className="category-card" onClick={() => fetchByCategory(3)}>📱 Mobiles</div>
          <div className="category-card" onClick={() => fetchByCategory(4)}>🎒 Accessories</div>
        </div>
      )}

      {products.length > 0 && (
        <>
          <button
            className="back-btn"
            onClick={() => {
              setProducts([]);
              setSelectedCategory(null);
            }}
          >
            ← Back
          </button>

          {/* ✅ pass setCartCount */}
          <ProductList products={products} setCartCount={setCartCount} />
        </>
      )}
    </div>
  );
}

export default Home;
