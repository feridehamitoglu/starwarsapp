import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useParams, useNavigate } from "react-router-dom";
import axios from "axios";

// --- ANA SAYFA (LİSTELEME) ---
const Home = () => {
  const [starships, setStarships] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchShips = async (pageNum, searchTerm, isLoadMore = false) => {
    setLoading(true);
    try {
      const res = await axios.get(`https://swapi.dev/api/starships/?page=${pageNum}&search=${searchTerm}`);
      if (isLoadMore) {
        setStarships((prev) => [...prev, ...res.data.results]);
      } else {
        setStarships(res.data.results);
      }
      setHasMore(!!res.data.next);
    } catch (error) {
      console.error("API Hatası:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchShips(1, search, false);
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [search]);

  return (
    <div className="container">
      <div className="logo-container">
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6c/Star_Wars_Logo.svg" alt="Star Wars" className="main-logo" />
      </div>

      <div className="search-wrapper">
        <label className="search-label">Name / Model</label>
        <div className="input-group">
          <input 
            className="search-input"
            placeholder="Name / Model" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="filter-btn">Filter</button>
        </div>
      </div>

      <div className="ship-grid">
        {starships.map((ship) => {
          const id = ship.url.split("/")[5];
          return (
            <div key={ship.name} className="ship-card">
              <div className="ship-image-container">
                <img 
                  src="/falcon-star-wars.jpeg" 
                  alt={ship.name} 
                  className="ship-image" 
                />
              </div>
              <div className="ship-info">
                <h3>{ship.name}</h3>
                <p><strong>Model:</strong> {ship.model}</p>
                <p><strong>Hyperdrive Rating:</strong> {ship.hyperdrive_rating}</p>
                <Link to={`/details/${id}`} className="detail-link">İncele</Link>
              </div>
            </div>
          );
        })}
      </div>

      {hasMore && !loading && (
        <button className="load-more" onClick={() => {
          const next = page + 1;
          setPage(next);
          fetchShips(next, search, true);
        }}>Load More</button>
      )}
      {loading && <div className="loading">Güç yükleniyor...</div>}
    </div>
  );
};

// --- DETAY SAYFASI ---
const Details = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ship, setShip] = useState(null);

  useEffect(() => {
    axios.get(`https://swapi.dev/api/starships/${id}/`)
      .then(res => setShip(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!ship) return <div className="loading">Detaylar getiriliyor...</div>;

  return (
    <div className="container detail-view">
      <button className="back-btn" onClick={() => navigate(-1)}>← Geri Dön</button>
      
      <div className="detail-card">
        <h1 className="detail-title">{ship.name}</h1>
        
        <div className="detail-image-box">
           <img 
              src="/falcon-star-wars.jpeg" 
              alt={ship.name} 
              className="ship-image" 
           />
        </div>

        <div className="detail-stats">
          <p><strong>Model:</strong> {ship.model}</p>
          <p><strong>Hyperdrive Rating:</strong> {ship.hyperdrive_rating}</p>
          <p><strong>Passengers:</strong> {ship.passengers}</p>
          <p><strong>Max Speed:</strong> {ship.max_atmosphering_speed}</p>
          <p><strong>Manufacturer:</strong> {ship.manufacturer}</p>
          <p><strong>Crew:</strong> {ship.crew}</p>
          <p><strong>Cargo Capacity:</strong> {ship.cargo_capacity}</p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/details/:id" element={<Details />} />
    </Routes>
  );
}