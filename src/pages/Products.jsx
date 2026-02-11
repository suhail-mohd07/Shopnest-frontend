import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:9090/api/products", { withCredentials: true })
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="home-container">
      <h2 className="page-title">Products</h2>

      <div className="product-grid">
        {products.map((p) => (
          <div className="product-card" key={p.productId}>
            {/* TEMP image */}
            <img
              src={`/assets/shirt${p.productId}.png`}
              alt={p.name}
              className="product-img"
              onError={(e) =>
                (e.target.src =
                  "https://via.placeholder.com/200x220?text=No+Image")
              }
            />

            <h4>{p.name}</h4>
            <p className="desc">{p.description}</p>
            <p className="price">₹ {p.price}</p>

            <button className="btn-cart">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
