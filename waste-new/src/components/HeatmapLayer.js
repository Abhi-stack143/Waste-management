import { useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";
import "leaflet.heat";

const HeatmapLayer = ({ bins }) => {
  const map = useMap();

  useEffect(() => {
    if (!bins || bins.length === 0) return;

    const heatData = bins.map(bin => [
      bin.latitude,
      bin.longitude,
      bin.fillLevel / 100
    ]);

    const heatLayer = L.heatLayer(heatData, {
      radius: 30,
      blur: 20,
      maxZoom: 18,
      gradient: {
        0.2: "blue",
        0.4: "lime",
        0.6: "yellow",
        0.8: "orange",
        1.0: "red"
      }
    });

    heatLayer.addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [bins, map]);

  return null;
};

export default HeatmapLayer;