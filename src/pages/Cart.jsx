import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

// ✅ import your images (same as ProductList)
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

function Cart() {
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:9090/api/cart/items", { withCredentials: true })
      .then((res) => setItems(res.data))
      .catch((err) => {
        console.log(err);
        navigate("/login");
      });
  }, []);

  const grandTotal = useMemo(() => {
    return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }, [items]);

  const updateQty = async (productId, newQty) => {
    try {
      await axios.put(
        "http://localhost:9090/api/cart/update",
        { productId, quantity: newQty },
        { withCredentials: true }
      );

      // update UI locally
      setItems((prev) =>
        newQty <= 0
          ? prev.filter((x) => x.productId !== productId)
          : prev.map((x) =>
            x.productId === productId ? { ...x, quantity: newQty } : x
          )
      );
    } catch (err) {
      alert(err.response?.data?.error || "Update failed");
    }
  };

  const handleCheckout = async () => {
  try {
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      alert("Razorpay SDK failed to load. Check internet.");
      return;
    }

    // 1) create order from backend
    const res = await axios.post(
      "http://localhost:9090/api/payment/create",
      {
        totalAmount: grandTotal,
        cartItems: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          price: i.price,
        })),
      },
      { withCredentials: true }
    );

    const { razorpayOrderId, orderId, amount } = res.data;

    // 2) open Razorpay popup
    const options = {
      key: "rzp_test_Rxll57u1VBVweI", // ✅ put your razorpay.key_id here
      amount: Math.round(Number(amount) * 100), // paise
      currency: "INR",
      name: "ShopNest",
      description: "Order Payment",
      order_id: razorpayOrderId,

      handler: async function (response) {
        try {
          // 3) verify payment in backend
          const verifyRes = await axios.post(
            "http://localhost:9090/api/payment/verify",
            {
              orderId: orderId, // our DB order id
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            },
            { withCredentials: true }
          );

          alert("Payment Success ✅");

          // 4) clear cart UI after success
          setItems([]);
        } catch (err) {
          console.log(err);
          alert(err.response?.data?.error || "Payment verification failed");
        }
      },

      theme: { color: "#2a5298" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (err) {
    console.log(err);
    alert(err.response?.data?.error || "Checkout failed");
  }
};


  const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const existing = document.getElementById("razorpay-script");
    if (existing) return resolve(true);

    const script = document.createElement("script");
    script.id = "razorpay-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};




  return (
    <div className="home-container">
      <div style={{ padding: "20px 30px" }}>
        <button className="back-btn" onClick={() => navigate("/home")}>
          ← Back
        </button>
        <h2 className="page-title">My Cart</h2>
      </div>

      {items.length === 0 ? (
        <p style={{ textAlign: "center", paddingBottom: "30px" }}>
          Cart is empty
        </p>
      ) : (
        <div className="cart-wrapper">
          <div className="cart-list">
            {items.map((i) => (
              <div className="cart-item" key={i.cartItemId}>
                <img
                  src={imageMap[i.productId]}
                  alt={i.name}
                  className="cart-img"
                />

                <div className="cart-info">
                  <h4>{i.name}</h4>
                  <p className="desc">₹ {i.price}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px" }}>
                    <button
                      className="qty-btn"
                      onClick={() => updateQty(i.productId, i.quantity - 1)}
                    >
                      −
                    </button>

                    <b>{i.quantity}</b>

                    <button
                      className="qty-btn"
                      onClick={() => updateQty(i.productId, i.quantity + 1)}
                    >
                      +
                    </button>
                  </div>

                </div>

                <div className="cart-subtotal">
                  <p>Subtotal</p>
                  <h4>₹ {(i.price * i.quantity).toFixed(2)}</h4>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Summary</h3>
            <p>Total Items: <b>{items.length}</b></p>
            <p className="summary-total">
              Grand Total: <b>₹ {grandTotal.toFixed(2)}</b>
            </p>
            <button
              className="btn-cart"
              style={{ marginTop: "10px" }}
              onClick={handleCheckout}
            >
              Checkout
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
