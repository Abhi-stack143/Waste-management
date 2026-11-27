import React from "react";

const RouteView = ({ route }) => {
  return (
    <div>
      <h2>Optimized Route</h2>
      <ol>
        {route.map(bin => (
          <li key={bin.id}>
            {bin.location} ({bin.fillLevel}%)
          </li>
        ))}
      </ol>
    </div>
  );
};

export default RouteView;