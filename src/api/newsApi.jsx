import axios from "axios";

const BASE = import.meta.env.VITE_NEWS_API_BASE || "https://gnews.io/api/v4";
const KEY =
  import.meta.env.VITE_NEWS_API_KEY || "a820c2113a35e46688a42a6a0fac1b5e";

// Fetch top headlines
export async function fetchTopHeadlines(
  country = "in",
  lang = "en",
  token = KEY
) {
  if (!token)
    throw new Error("No API key provided. Set VITE_NEWS_API_KEY in your .env");

  const url = `${BASE}/top-headlines?apikey=${token}&lang=${lang}&country=${country}`;
  const res = await axios.get(url);

  return res.data;
}

// Search news
export async function searchNews(query, token = KEY, pageSize = 20) {
  if (!token)
    throw new Error("No API key provided. Set VITE_NEWS_API_KEY in your .env");

  const url = `${BASE}/search?q=${encodeURIComponent(
    query
  )}&apikey=${token}&max=${pageSize}`;
  const res = await axios.get(url);

  return res.data;
}
