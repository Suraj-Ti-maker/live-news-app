import React, { useEffect, useState } from "react";
import { fetchTopHeadlines, searchNews } from "../api/newsApi";
import NewsCard from "../components/NewsCard";

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [country, setCountry] = useState("in");

  useEffect(() => {
    loadTop();
  }, [country]);

  async function loadTop() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchTopHeadlines(country);
      // GNews returns { articles: [...] }
      setArticles(res.articles || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function doSearch(e) {
    e?.preventDefault();
    if (!query) return;
    setLoading(true);
    setError(null);
    try {
      const res = await searchNews(query);
      setArticles(res.articles || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="container">
      <header className="header">
        <h1>Live News App</h1>

        <form className="search-form" onSubmit={doSearch}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news (e.g. bitcoin, cricket, election)"
          />
          <button type="submit">Search</button>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              loadTop();
            }}
          >
            Reset
          </button>
        </form>

        <div className="controls">
          <label>
            Country:
            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
            >
              <option value="in">India</option>
              <option value="us">USA</option>
              <option value="gb">UK</option>
              <option value="au">Australia</option>
              <option value="ca">Canada</option>
            </select>
          </label>
          <button onClick={loadTop}>Refresh</button>
        </div>
      </header>
      <section className="content">
        {loading && <div className="status">Loading...</div>}
        {error && <div className="status error">Error: {error}</div>}

        {!loading && !error && articles.length === 0 && (
          <div className="status">No articles found.</div>
        )}

        <div className="grid">
          {articles.map((a, i) => (
            <NewsCard key={i} article={a} />
          ))}
        </div>
      </section>

      <footer className="footer">
        Powered by your news API • Add your API key in .env
      </footer>
    </main>
  );
}
