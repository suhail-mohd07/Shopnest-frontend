import shirt1 from "../assets/shirt1.jfif";
import shirt2 from "../assets/shirt2.jfif";
import shirt3 from "../assets/shirt3.jfif";
import shirt4 from "../assets/shirt4.jfif";
import shirt5 from "../assets/shirt5.jfif";
import shirt6 from "../assets/shirt6.jfif";
import shirt7 from "../assets/shirt7.jfif";
import shirt8 from "../assets/shirt8.jfif";
import shirt9 from "../assets/shirt9.jfif";
import shirt10 from "../assets/shirt10.jfif";
import shirt11 from "../assets/shirt11.jfif";
import shirt12 from "../assets/shirt12.jfif";
import shirt13 from "../assets/shirt13.jfif";
import shirt14 from "../assets/shirt14.jfif";
import shirt15 from "../assets/shirt15.jfif";
import axios from "axios";

const imageMap = {
  1: shirt1,
  2: shirt2,
  3: shirt3,
  4: shirt4,
  5: shirt5,
  6: shirt6,
  7: shirt7,
  8: shirt8,
  9: shirt9,
  10: shirt10,
  11: shirt11,
  12: shirt12,
  13: shirt13,
  14: shirt14,
  15: shirt15,
};


function ProductList({ products, setCartCount }) {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <div className="product-card" key={p.productId}>
          <img
            src={imageMap[p.productId]}
            alt={p.name}
            className="product-img"
          />
          <h4>{p.name}</h4>
          <p>{p.description}</p>
          <p className="price">₹ {p.price}</p>

          <button
            className="btn-cart"
            onClick={async () => {
              try {
                const res = await axios.post(
                  "http://localhost:9090/api/cart/add",
                  { productId: p.productId, quantity: 1 },
                  { withCredentials: true }
                );

                // ✅ instant update in navbar
                setCartCount(res.data.count);

                alert("Added to cart ✅");
              } catch (err) {
                alert(err.response?.data?.error || err.message);
              }
            }}
          >
            Add to Cart
          </button>


        </div>
      ))}
    </div>
  );
}

export default ProductList;
