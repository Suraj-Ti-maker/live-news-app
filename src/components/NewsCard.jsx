import React from "react";

export default function NewsCard({ article }) {
  const { title, description, image, url, publishedAt, source } = article;
  const date = publishedAt ? new Date(publishedAt).toLocaleString() : "";

  return (
    <article className="news-card">
      {image ? (
        <img src={image} alt={title} className="news-image" />
      ) : (
        <div className="news-image placeholder">No image</div>
      )}

      <div className="news-body">
        <h3 className="news-title">{title}</h3>
        <p className="news-desc">{description}</p>

        <div className="news-meta">
          <small>{source?.name || source}</small>
          <small>{date}</small>
        </div>

        <a
          className="news-link"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read more ↗
        </a>
      </div>
    </article>
  );
}
