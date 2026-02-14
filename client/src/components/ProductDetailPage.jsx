import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/ProductDetail.css";

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [showNumber, setShowNumber] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p className="loading">Loading...</p>;

  return (
    <div className="detail-wrapper">

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span onClick={() => navigate("/")}>Home</span> &gt;
        <span>{product.category?.main}</span> &gt;
        <span>{product.category?.sub}</span> &gt;
        <span className="current">{product.title}</span>
      </div>

      <div className="detail-container">

        {/* LEFT SIDE */}
        <div className="left-section">

          {/* Main Image */}
          <div className="main-image">
            <img
              src={`http://localhost:5000/uploads/${product.images[activeImage]}`}
              alt="product"
            />
          </div>

          {/* Thumbnails */}
          <div className="thumbnail-row">
            {product.images.map((img, index) => (
              <img
                key={index}
                src={`http://localhost:5000/uploads/${img}`}
                className={activeImage === index ? "active-thumb" : ""}
                onClick={() => setActiveImage(index)}
                alt="thumb"
              />
            ))}
          </div>

          {/* Highlights */}
          <div className="highlight-box">
            {product.dynamicFields?.fuel && (
              <div className="highlight-item">
                {product.dynamicFields.fuel}
              </div>
            )}

            {product.dynamicFields?.kmDriven && (
              <div className="highlight-item">
                {product.dynamicFields.kmDriven.toLocaleString()} KM
              </div>
            )}

            {product.dynamicFields?.transmission && (
              <div className="highlight-item">
                {product.dynamicFields.transmission}
              </div>
            )}
          </div>

          {/* Overview */}
          <div className="overview-box">
            <h3>Overview</h3>

            <div className="overview-grid">
              {Object.entries(product.dynamicFields || {}).map(
                ([key, value]) => (
                  <div key={key}>
                    <p className="label">{key}</p>
                    <p className="value">{value}</p>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Description */}
          <div className="description-box">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="right-section">

          <div className="price-box">
            <h2>₹ {product.price.toLocaleString()}</h2>
            <p className="title">
              {product.dynamicFields?.brand}{" "}
              {product.title}{" "}
              ({product.dynamicFields?.year})
            </p>

            <p className="location">
              {product.location?.city}, {product.location?.state}
            </p>

            <p className="posted">
              Posted on {new Date(product.createdAt).toDateString()}
            </p>

          </div>

          <div className="seller-box">
            <div className="seller-info">
              <div className="posted-by">
                  <span>Posted by</span>
                 <div className="avatar">
                  {product.user?.name?.charAt(0).toUpperCase()}
                </div>
            </div>

              <div>
                <p className="seller-name">{product.user?.name}</p>
                <p className="member">Member since 2026</p>
              </div>
            </div>

            <button className="chat-btn">Chat with seller</button>
                    </div>

           <div className="posted-in">
            <p>POSTED IN</p><br></br>
            <p className="posted">
                  {product.location?.city}, {product.location?.state}

            </p>

          </div>
          <div className="location-banner"></div>
           <img src="/location.jpg"/>
        </div>

      </div>
    </div>
  );
}

export default ProductDetailPage;
