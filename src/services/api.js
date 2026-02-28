import axios from "axios";

const API = axios.create({
  baseURL: "https://personal-finance-backend.onrender.com/api",
});

export default API;