import React, { useState } from "react";
import "../styles/blogs.css";

const blogs = [
  {
    title: "Summer Collection 2026",
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500",
    desc: "Discover the latest fashion trends for this summer."
  },
  {
    title: "Trending Bags",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    desc: "Premium bags for every occasion."
  },
  {
    title: "Beauty Essentials",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
    desc: "Skincare and makeup products loved by everyone."
  }
];

const Blogs = () => {
  const [index, setIndex] = useState(0);

  const prevBlog = () => {
    setIndex((prev) => (prev === 0 ? blogs.length - 1 : prev - 1));
  };

  const nextBlog = () => {
    setIndex((prev) => (prev === blogs.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="blogs">
      <button onClick={prevBlog}>👈</button>

      <div className="blog-card">
        <img src={blogs[index].image} alt={blogs[index].title} />
        <h2>{blogs[index].title}</h2>
        <p>{blogs[index].desc}</p>
      </div>

      <button onClick={nextBlog}>👉</button>
    </div>
  );
};

export default Blogs;