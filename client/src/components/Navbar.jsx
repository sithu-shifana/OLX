import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect, useContext } from "react";
import { FiSearch, FiUser } from "react-icons/fi";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FaRegHeart } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  const [keyword, setKeyword] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("India");
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const navigate = useNavigate();
  const profileRef = useRef();

  const handleSearch = () => {
    if (keyword.trim()) {
      navigate(`/?keyword=${keyword}`);
    } else {
      navigate("/");
    }
  };

  const handleLogout = () => {
    logout();
    setShowProfileDropdown(false);
    navigate("/");
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const firstLetter =
    user?.name?.charAt(0)?.toUpperCase() ||
    user?.email?.charAt(0)?.toUpperCase() ||
    user?.phone?.charAt(0)?.toUpperCase();

  return (
    <div className="navbar-top">
      <div className="nav-left">
        <Link to="/" className="logo">
          <img src="/OLX_New_Logo.png" alt="logo" />
        </Link>

        <div className="location-box">
          <HiOutlineLocationMarker size={20} />
          <span>{selectedLocation}</span>
        </div>

        <div className="search-box">
          <input
            type="text"
            placeholder='Search "Mobiles"'
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button onClick={handleSearch}>
            <FiSearch size={20} />
          </button>
        </div>
      </div>

      <div className="nav-right">
        <div className="wishlist">
          <FaRegHeart size={22} />
        </div>
        {user&&(
          <div className="chat-icon">
            <img src='chat-icon.jpg'/>

        </div>
        )}
       

        {/* BEFORE LOGIN */}
        {!user && (
          <Link to="/login" className="login-link">
            <div className="login-content">
              <FiUser size={20} />
              <span>Login</span>
            </div>
          </Link>
        )}

        {/* AFTER LOGIN */}
        {user && (
          <div className="profile-wrapper" ref={profileRef}>
            <div
              className="avatar-circle"
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            >
              {firstLetter}
            </div>

            {showProfileDropdown && (
              <div className="profile-dropdown">
                <div className="profile-header">
                  <div className="avatar-circle large">
                    {firstLetter}
                  </div>
                  <div>
                    <h4>{user.name || "User"}</h4>
                    <p>{user.email || user.phone}</p>
                  </div>
                </div>

                <Link to="/profile">View & Edit Profile</Link>
                <Link to="/my-ads">My Ads</Link>
                <Link to="/business">Buy Business Packages</Link>
                <Link to="/cart">View Cart</Link>
                <Link to="/settings">Settings</Link>
                <Link to="/language">Select Language</Link>

                <div className="divider"></div>

                <div className="logout" onClick={handleLogout}>
                  Logout
                </div>
              </div>
            )}
          </div>
        )}

        <Link to="/post-ad" className="sell-btn">
          + SELL
        </Link>
        {user&&(
 <div className="bell-icon">
          <img src='bell.png'/>
        </div>
        )}
       
      </div>
    </div>
  );
}

export default Navbar;
