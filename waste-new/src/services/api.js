import axios from "axios";

const BASE_URL = "http://localhost:8080/api/bins";

export const getBins = () => axios.get(BASE_URL);

export const getUrgentBins = () => axios.get(BASE_URL + "/urgent");

export const getRoute = (truckLat, truckLng) =>
  axios.get(BASE_URL + "/route", {
    params: { truckLat, truckLng }
  });

export const getFastBins = () =>
  axios.get(BASE_URL + "/fast");