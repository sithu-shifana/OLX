import { FaRegHeart } from "react-icons/fa";
import "./ProductCard.css";
import { useNavigate } from "react-router-dom";


function ProductCard({ product }) {
    const navigate = useNavigate();

  const firstImage =
    product.images && product.images.length > 0
      ? product.images[0]
      : null;

  return (
    <div className="card" onClick={() => navigate(`/product/${product._id}`)}>
      <div className="card-image">
        <img
          src={
            firstImage
              ? `http://localhost:5000/uploads/${firstImage}`
              : "https://via.placeholder.com/300"
          }
          alt={product.title}
        />
        <FaRegHeart className="heart" />
      </div>

      <div className="card-body">
        <h3 className="price">₹ {product.price}</h3>
        <p className="title">{product.title}</p>

        <p className="location">
          {product.location?.state && product.location?.city
            ? `${product.location.state}, ${product.location.city}`
            : "India"}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;
