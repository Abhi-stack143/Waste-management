import React from "react";

const BinCard = ({ bin }) => {
  const getColor = () => {
    if (bin.fillLevel < 50) return "green";
    if (bin.fillLevel < 80) return "orange";
    return "red";
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "10px",
      margin: "10px",
      borderRadius: "10px",
      width: "250px"
    }}>
      <h3>{bin.location}</h3>

      <p>Fill Level: {bin.fillLevel}%</p>
      <div style={{
        height: "10px",
        background: "#eee",
        borderRadius: "5px"
      }}>
        <div style={{
          width: `${bin.fillLevel}%`,
          background: getColor(),
          height: "10px",
          borderRadius: "5px"
        }}></div>
      </div>

      <p>Growth Rate: {bin.growthRate?.toFixed(2)} %/hr</p>
    </div>
  );
};

export default BinCard;