import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories } from "../data/categoryData";
import "./CategorySection.css";

function CategorySection() {
  const navigate = useNavigate();
  const [selectedMain, setSelectedMain] = useState(null);

 const handleSubClick = (main, sub) => {
  navigate(`/?category=${main}&sub=${sub}`);
  setSelectedMain(null);   // 🔥 CLOSE AFTER CLICK
};


  return (
    <div className="category-wrapper">

      {/* MAIN CATEGORIES */}
      {!selectedMain && (
        <div className="category-grid">
          {categories.map((cat) => (
            <div
              key={cat.main}
              className="category-card"
              onClick={() => setSelectedMain(cat)}
            >
              <div className="category-image">
                <img src={cat.image} alt={cat.main} />
              </div>
              <p>{cat.main}</p>
            </div>
          ))}
        </div>
      )}

      {/* SUBCATEGORIES */}
      {selectedMain && (
        <div className="subcategory-section">

          <div className="subcategory-header">
            <h2>{selectedMain.main}</h2>
            <button onClick={() => setSelectedMain(null)}>✕</button>
          </div>

          <div className="subcategory-grid">
            {selectedMain.sub.map((sub) => (
              <div
                key={sub.name}
                className="subcategory-card"
                onClick={() =>
                  handleSubClick(selectedMain.main, sub.name)
                }
              >
                <img src={sub.image} alt={sub.name} />
                <p>{sub.name}</p>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
}

export default CategorySection;
