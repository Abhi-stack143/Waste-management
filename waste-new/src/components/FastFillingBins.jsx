import React, { useEffect, useState } from "react";
import { getFastBins } from "../services/api"; 

const FastFillingBins = () => {
  const [bins, setBins] = useState([]);

  useEffect(() => {
    fetchFastBins();

    // auto refresh every 5 sec
    const interval = setInterval(fetchFastBins, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchFastBins = () => {
    getFastBins()
      .then((res) => setBins(res.data))
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>⚡ Fast Filling Bins</h2>

      {bins.length === 0 ? (
        <p>No fast filling bins</p>
      ) : (
        <div style={{ display: "grid", gap: "10px" }}>
          {bins.map((bin) => (
            <div
              key={bin.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: "10px",
                padding: "15px",
                backgroundColor: "#0466fa", // light blue
              }}
            >
              <h3>{bin.location}</h3>

              <p>📍 Lat: {bin.latitude}</p>
              <p>📍 Lng: {bin.longitude}</p>

              <p>
                🗑 Fill Level:{" "}
                <strong>{bin.fillLevel}%</strong>
              </p>

              <p>
                ⚡ Growth Rate:{" "}
                <strong>{bin.growthRate.toFixed(2)}</strong>
              </p>

              {/* Progress Bar */}
              <div
                style={{
                  height: "10px",
                  background: "#ddd",
                  borderRadius: "5px",
                  marginTop: "10px",
                }}
              >
                <div
                  style={{
                    width: `${bin.fillLevel}%`,
                    height: "100%",
                    background: "blue",
                    borderRadius: "5px",
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FastFillingBins;