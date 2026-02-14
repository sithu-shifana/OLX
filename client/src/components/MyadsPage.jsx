import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import "./myAds.css";

function MyAdsPage() {
  const [ads, setAds] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAds = async () => {
      try {
        const res = await api.get("/products/my-ads");
        setAds(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchAds();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this ad?")) return;

    await api.delete(`/products/${id}`);
    setAds((prev) => prev.filter((ad) => ad._id !== id));
  };

  return (
    <div className="myads-container">
      <h2>My Ads</h2>

      {ads.length === 0 ? (
        <p>No ads posted yet.</p>
      ) : (
        <div className="ads-grid">
          {ads.map((ad) => (
            <div key={ad._id} className="ad-card">

              {/* 🔥 IMAGE SECTION */}
              <div className="image-slider">
                {ad.images.map((img, index) => (
                  <img
                    key={index}
                    src={`http://localhost:5000/uploads/${img}`}
                    alt="ad"
                  />
                ))}
              </div>

              {/* 🔥 DETAILS SECTION */}
              <div className="ad-details">
                <h3>{ad.title}</h3>
                <p className="price">₹ {ad.price}</p>

                <p className="desc">{ad.description}</p>

                <p>
                  <strong>Category:</strong> {ad.category.main} / {ad.category.sub}
                </p>

                <p>
                  <strong>Location:</strong> {ad.location.city}, {ad.location.state}
                </p>

                {/* Dynamic Fields */}
                {ad.dynamicFields &&
                  Object.entries(ad.dynamicFields).map(([key, value]) => (
                    <p key={key}>
                      <strong>{key}:</strong> {value}
                    </p>
                  ))}
              </div>

              {/* 🔥 ACTION BUTTONS */}
              <div className="ad-actions">
                <button onClick={() => navigate(`/edit-ad/${ad._id}`)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(ad._id)}>
                  Delete
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyAdsPage;
