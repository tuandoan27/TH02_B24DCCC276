import axios from "axios";

const API_URL = "https://api.spaceflightnewsapi.net/v4/articles?limit=10";

export const layTinTuc = async () => {
  const res = await axios.get(API_URL);
  return res.data.results;
};
