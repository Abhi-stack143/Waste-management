import React from "react";

const UrgentBins = ({ bins }) => {
  return (
  //   <div>
      
  //     {bins.map(bin => (
  //       <p key={bin.id}>
  //         {bin.location} - {bin.fillLevel}%
  //       </p>
  //     ))}
  //   </div>
  // );

  <div style={{ padding: "20px" }}>
      <h2 style={{ color: "red" }}>Urgent Bins</h2>

      {bins.length === 0 ? (
        <p>No Urgent Bins</p>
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

export default UrgentBins;