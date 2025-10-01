import React, { useEffect, useState } from "react";
import axios from "axios";
import Slider from "react-slick";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const [hostels, setHostels] = useState([]);
  const navigate = useNavigate();

  

  useEffect(() => {
    axios
      .get("/hostel/getAll", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setHostels(res.data))
      .catch((err) => console.error("Error fetching hostels:", err));
  }, []);

  const handleViewMore = () => {
    navigate("/hostels");
  };

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 2500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  const cardSliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="home-container">
     
      <header className="home-header">
        <div className="logo">CampusCrib</div>
        <div className="search-bar">
          <input type="text" placeholder="Search hostels..." />
        </div>
        <div className="nav-links">
          <a href="/login" className="btn">Signin</a>
        </div>
      </header>

 
      <section className="hero-slider">
        <Slider {...sliderSettings}>
          {hostels.slice(0, 3).map((hostel) => (
            <div className="hero-slide" key={hostel.id}>
              {hostel.images?.[0] ? (
                <img src={hostel.images[0].imageUrl} alt={hostel.name} />
              ) : (
                <div className="hero-placeholder">No Image</div>
              )}
              <div className="hero-caption">
                <h2>{hostel.name}</h2>
                <p>{hostel.description}</p>
              </div>
            </div>
          ))}
        </Slider>
      </section>


      <section className="carousel-section">
        <h2 className="carousel-title">Featured Hostels</h2>
        <Slider {...cardSliderSettings} className="hostels-slider">
          {hostels.map((hostel) => (
            <div className="hostel-card" key={hostel.id}>
              {hostel.images?.[0] ? (
                <img
                  src={hostel.images[0].imageUrl}
                  alt={hostel.name}
                  className="hostel-img"
                  onError={(e) => (e.target.style.display = "none")}
                />
              ) : (
                <div className="no-image">No Image</div>
              )}
              <h3>{hostel.name}</h3>
              <p>{hostel.description}</p>
              <button
                className="see-details-btn"
                onClick={() => navigate(`/hostel/${hostel.id}`)}
              >
                See Details
              </button>
            </div>
          ))}
        </Slider>
        {hostels.length > 4 && (
          <button className="view-more-btn" onClick={handleViewMore}>
            View More
          </button>
        )}
      </section>
    </div>
  );
}
