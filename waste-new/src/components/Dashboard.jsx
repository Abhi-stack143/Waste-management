import React, { useEffect, useState } from "react";
import { getBins, getUrgentBins, getRoute, getFastBins } from "../services/api";

import BinCard from "./BinCard";
import UrgentBins from "./UrgentBins";
import RouteView from "./RouteView";
import FastFillingBins from "./FastFillingBins";
import HeatmapLayer from "./HeatmapLayer";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix marker issue
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// 🚚 Truck Icon
const truckIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/1995/1995507.png",
  iconSize: [40, 40],
});

const Dashboard = () => {
  const [bins, setBins] = useState([]);
  const [urgent, setUrgent] = useState([]);
  const [route, setRoute] = useState([]);
  const [fastBins, setFastBins] = useState([]);
  const [filter, setFilter] = useState("ALL");

  // 🚚 Driver Location
  const [driverPos, setDriverPos] = useState([16.50745, 80.64660]);

  // 📡 Get Live Location
  const getDriverLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setDriverPos([pos.coords.latitude, pos.coords.longitude]);
      },
      (err) => {
        console.log("Location error:", err);
      }
    );
  };

  const loadData = async () => {
    try {
      const resBins = await getBins();
      const resUrgent = await getUrgentBins();
      const resFast = await getFastBins();

      // 🔥 Send driver location to backend
      const resRoute = await getRoute(driverPos[0], driverPos[1]);

      setBins(resBins.data);
      setUrgent(resUrgent.data);
      setFastBins(resFast.data);
      setRoute(resRoute.data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    getDriverLocation();
    loadData();

    const interval = setInterval(() => {
      getDriverLocation();
      loadData();
    }, 5000);

    return () => clearInterval(interval);
  }, [driverPos[0], driverPos[1]]);

  // 📊 Filter logic
  const getFilteredBins = () => {
    if (filter === "URGENT") return urgent;
    if (filter === "FAST") return fastBins;
    return bins;
  };

  // 🎨 Marker Color Logic
  const getMarkerIcon = (bin) => {
    let color = "green";

    if (bin.fillLevel > 80) color = "red";
    else if (bin.fillLevel > 50) color = "orange";

    if (bin.growthRate > 5) color = "blue";

    return new L.DivIcon({
      html: `<div style="
        background:${color};
        width:15px;
        height:15px;
        border-radius:50%;
        border:2px solid white;">
      </div>`
    });
  };

  const routeCoords = route.map(bin => [bin.latitude, bin.longitude]);

  return (
    <div style={{ padding: "20px", background: "#0f172a", color: "white" }}>
      <h1>🗑 Smart Waste Dashboard</h1>

      {/* 🎛 FILTER BUTTONS */}
      <div style={{ marginBottom: "15px" , marign:"100px" , display:"flex",height :"100px",width:"100%",flexDirection:"row",justifyContent:"space-evenly",alignItems:"center"}}>
        <button onClick={() => setFilter("ALL")} style={{height :"50px",width:"150px",letterSpacing:"2px",fontSize:"20px",borderRadius:"25px"}}>All</button>
        <button onClick={() => setFilter("URGENT")} style={{height :"50px",width:"150px",letterSpacing:"2px",fontSize:"20px",borderRadius:"25px"}}>Urgent</button>
        <button onClick={() => setFilter("FAST")} style={{height :"50px",width:"150px",letterSpacing:"2px",fontSize:"20px",borderRadius:"25px"}}>Fast Filling</button>
      </div>

      {/* 🔴 Urgent */}
      <UrgentBins bins={urgent} />

      {/* ⚡ Fast Filling */}
      <FastFillingBins bins={fastBins} />

      {/* 🗺 MAP */}
      <h2>🚚 Live Smart Map</h2>
      <MapContainer
        center={driverPos}
        zoom={13}
        style={{
          height: "450px",
          width: "100%",
          borderRadius: "12px",
          marginBottom: "20px"
        }}
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

        {/* 🔥 Heatmap */}
        <HeatmapLayer bins={bins} />

        {/* 📍 Bins */}
        {getFilteredBins().map(bin => (
          <Marker
            key={bin.id}
            position={[bin.latitude, bin.longitude]}
            icon={getMarkerIcon(bin)}
          >
            <Popup>
              <strong>{bin.location}</strong><br />
              Fill: {bin.fillLevel}%<br />
              Growth: {bin.growthRate.toFixed(2)}
            </Popup>
          </Marker>
        ))}

        {/* 🚚 Driver */}
        <Marker position={driverPos} icon={truckIcon}>
          <Popup>🚚 You (Driver)</Popup>
        </Marker>

        {/* 🛣 Route */}
        {routeCoords.length > 0 && (
          <Polyline positions={[driverPos, ...routeCoords]} />
        )}
      </MapContainer>

      {/* 📦 All bins */}
      <h2>All Bins</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {bins.map(bin => (
          <BinCard key={bin.id} bin={bin} />
        ))}
      </div>

      {/* 🚚 Route List */}
      <RouteView route={route} />
    </div>
  );
};

export default Dashboard;