import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import CategorySection from "../components/CategorySection";
import "../components/HomePage.css";
import SecondNavbar from "../components/SecondNabar";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const location = useLocation();

  // Read query params
  const query = new URLSearchParams(location.search);
  const keyword = query.get("keyword") || "";
  const category = query.get("category") || "";
  const sub = query.get("sub") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const res = await api.get(
          `/products?keyword=${keyword}&category=${category}&sub=${sub}`
        );

        setProducts(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [location.search]);

  return (
    <div className="home-wrapper">

      {/* CATEGORY SECTION */}
      <CategorySection />

      {/* Breadcrumb */}
      {(category || sub) && (
        <div className="breadcrumb">
          Home
          {category && ` / ${category}`}
          {sub && ` / ${sub}`}
        </div>
      )}

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Products */}
      <div className="home">
        {!loading && products.length === 0 && (
          <p>No products found 😢</p>
        )}

        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>

    </div>
  );
}

export default HomePage;
