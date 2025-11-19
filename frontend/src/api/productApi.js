import axios from "axios";

const API_URL = "https://hungerbites-1.onrender.com/api/products";

export const getAllProducts = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};
