import axios from "axios";

const API = axios.create({
  baseURL: "https://back-service-do2n.onrender.com/api/items",
});

export default API;