import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export const layTatCaSinhVien = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const laySinhVienTheoId = async (id: string) => {
  const res = await axios.get(`${API_URL}/${id}`);
  return res.data;
};
