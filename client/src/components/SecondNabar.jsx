import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { categories } from "../data/categoryData";
import "./SecondNavbar.css";

function SecondNavbar() {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef();

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="second-navbar">

      {/* Wrapper */}
      <div className="all-category-wrapper" ref={menuRef}>

        {/* CLICK BUTTON */}
        <div
          className="all-category-btn"
          onClick={() => setShowMenu((prev) => !prev)}
        >
          ☰  ALL CATEGORIES
        </div>

        {/* DROPDOWN */}
        {showMenu && (
          <div className="mega-dropdown">


  {/* 🔥 ALL CATEGORIES OPTION */}
    <div className="mega-column">
      <Link
        to="/"
        className="mega-link all-link"
        onClick={() => setShowMenu(false)}
      >
        View All Categories
      </Link>
    </div>
            {categories.map((cat, index) => (
              <div key={index} className="mega-column">

                <h4>{cat.main}</h4>

                {cat.sub.map((subItem, subIndex) => (
                  <Link
                    key={subIndex}
                    to={`/?category=${cat.main}&sub=${subItem.name}`}
                    className="mega-link"
                    onClick={() => setShowMenu(false)}
                  >
                    {subItem.name}
                  </Link>
                ))}

              </div>
            ))}

          </div>
        )}

      </div>

      {/* CATEGORY PILLS */}
      <div className="category-pills">
        {categories.map((cat, index) => (
          <Link
            key={index}
            to={`/?category=${cat.main}`}
            className="pill"
          >
            {cat.main}
          </Link>
        ))}
      </div>

    </div>
  );
}

export default SecondNavbar;
