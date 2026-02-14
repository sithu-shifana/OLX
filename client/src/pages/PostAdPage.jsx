import { useState, useEffect } from "react";
import { IoChevronForward } from "react-icons/io5";
import { State, City } from "country-state-city";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { categories, dynamicFields } from "../data/categoryData";
import "../styles/postAdd.css";

function PostAdPage({ editMode = false, existingData = null }) {
  const navigate = useNavigate();

  const [selectedMain, setSelectedMain] = useState(null);
  const [selectedSub, setSelectedSub] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  const [images, setImages] = useState([]);
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [dynamicData, setDynamicData] = useState({});
  const [loading, setLoading] = useState(false);

  /* ================= PREFILL FOR EDIT ================= */

  useEffect(() => {
    if (editMode && existingData) {
      setSelectedMain(existingData.category.main);
      setSelectedSub(existingData.category.sub);
      setTitle(existingData.title);
      setDescription(existingData.description);
      setPrice(existingData.price);
      setSelectedState(existingData.location.state);
      setSelectedCity(existingData.location.city);
      setDynamicData(existingData.dynamicFields || {});

      // 🔥 Load existing images
      const oldImages = existingData.images.map((img) => ({
        preview: `http://localhost:5000/uploads/${img}`,
        existing: true,
        filename: img,
      }));

      setImages(oldImages);
    }
  }, [editMode, existingData]);

  /* ================= IMAGE UPLOAD ================= */

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      existing: false,
    }));

    setImages((prev) => [...prev, ...newImages]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);

      formData.append(
        "category",
        JSON.stringify({ main: selectedMain, sub: selectedSub })
      );

      formData.append(
        "location",
        JSON.stringify({ state: selectedState, city: selectedCity })
      );

      formData.append("dynamicFields", JSON.stringify(dynamicData));

      // 🔥 Only send NEW images
      images.forEach((img) => {
        if (!img.existing) {
          formData.append("images", img.file);
        }
      });

      if (editMode) {
        await api.put(`/products/${existingData._id}`, formData);
        alert("Ad updated successfully 😌🔥");
      } else {
        await api.post("/products", formData);
        alert("Ad posted successfully 😌🔥");
      }

      navigate("/my-ads");

    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const states = State.getStatesOfCountry("IN");
  const cities = selectedState
    ? City.getCitiesOfState("IN", selectedState)
    : [];

  return (
    <div className="olx-wrapper">

      <h2 className="heading">
        {editMode ? "EDIT YOUR AD" : "POST YOUR AD"}
      </h2>

      {/* CATEGORY (ONLY NEW POST) */}
      {!selectedSub && !editMode && (
        <div className="category-box">

          <div className="main-category">
            {categories.map((cat) => (
              <div
                key={cat.main}
                className={`cat-item ${
                  selectedMain === cat.main ? "active" : ""
                }`}
                onClick={() => setSelectedMain(cat.main)}
              >
                {cat.main}
                <IoChevronForward />
              </div>
            ))}
          </div>

          <div className="sub-category">
            {selectedMain &&
              categories
                .find((cat) => cat.main === selectedMain)
                ?.sub.map((sub) => (
                  <div
                    key={sub.name}
                    className="sub-item"
                    onClick={() => setSelectedSub(sub.name)}
                  >
                    {sub.name}
                  </div>
                ))}
          </div>
        </div>
      )}

      {/* FORM */}
      {(selectedSub || editMode) && (
        <div className="form-box">

          <p className="breadcrumb">
            {selectedMain} / {selectedSub}
            {!editMode && (
              <span onClick={() => setSelectedSub(null)}> Change</span>
            )}
          </p>

          {/* Dynamic Fields */}
          {dynamicFields[selectedMain]?.map((field, i) => (
            <div key={i}>
              <label>{field.label}</label>

              {field.type === "select" ? (
                <select
                  value={dynamicData[field.name] || ""}
                  onChange={(e) =>
                    setDynamicData((prev) => ({
                      ...prev,
                      [field.name]: e.target.value,
                    }))
                  }
                >
                  <option value="">Select</option>
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  value={dynamicData[field.name] || ""}
                  onChange={(e) =>
                    setDynamicData((prev) => ({
                      ...prev,
                      [field.name]: e.target.value,
                    }))
                  }
                />
              )}
            </div>
          ))}

          <label>Ad Title *</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />

          <label>Description *</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label>Price *</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          {/* ================= IMAGES ================= */}

          <div className="section">
            <h3>Photos (Max 12)</h3>

            <div className="photo-grid">
              {[...Array(12)].map((_, index) => (
                <div key={index} className="photo-box">

                  {images[index] ? (
                    <>
                      <img
                        src={images[index].preview}
                        alt="preview"
                        className="preview-img"
                      />

                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => removeImage(index)}
                      >
                        ×
                      </button>
                    </>
                  ) : (
                    <>
                      <input
                        type="file"
                        hidden
                        id={`file-${index}`}
                        onChange={handleImageUpload}
                      />
                      <label
                        htmlFor={`file-${index}`}
                        className="upload-label"
                      >
                        Add Photo
                      </label>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* LOCATION */}

          <label>State *</label>
          <select
            value={selectedState}
            onChange={(e) => {
              setSelectedState(e.target.value);
              setSelectedCity("");
            }}
          >
            <option value="">Select State</option>
            {states.map((s) => (
              <option key={s.isoCode} value={s.isoCode}>
                {s.name}
              </option>
            ))}
          </select>

          {selectedState && (
            <>
              <label>City *</label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
              >
                <option value="">Select City</option>
                {cities.map((c) => (
                  <option key={c.name} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="post-btn"
          >
            {loading
              ? "Processing..."
              : editMode
              ? "UPDATE AD"
              : "POST NOW"}
          </button>

        </div>
      )}
    </div>
  );
}

export default PostAdPage;
