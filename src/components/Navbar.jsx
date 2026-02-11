import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Navbar({ onSearch, cartCount }) {

  const navigate = useNavigate();
  // const [cartCount, setCartCount] = useState(0);
  const [showProfile, setShowProfile] = useState(false);
  const [query, setQuery] = useState("");
  const profileRef = useRef(null);

  useEffect(() => {
    axios
      .get("http://localhost:9090/api/cart/items/count", { withCredentials: true })
      .then((res) => setCartCount(res.data.count))
      .catch(() => setCartCount(0));
  }, []);

  const logout = () => {
    axios
      .post("http://localhost:9090/api/logout", {}, { withCredentials: true })
      .then(() => navigate("/login"))
      .catch(() => navigate("/login"));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query);
  };


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  return (
    <div className="navbar">
      <div className="logo">ShopNest</div>

      {/* 🔍 Search Bar */}
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button>Search</button>
      </form>

      <div className="nav-right">
        <div className="cart" onClick={() => navigate("/cart")}>
  🛒 {cartCount}
</div>


        <div className="profile-wrapper" ref={profileRef}>
          <div className="profile" onClick={() => setShowProfile((p) => !p)}>
            👤
          </div>

          {showProfile && (
            <div className="dropdown">
              <button onClick={logout}>Logout</button>
            </div>
          )}
        </div>


      </div>
    </div>
  );
}

export default Navbar;
