import React from 'react';
import { FiCalendar, FiUser, FiArrowRight } from 'react-icons/fi';
import './Blog.css';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "10 Tips for First-Time Home Buyers",
      excerpt: "Buying your first home? Here are essential tips to help you navigate the process...",
      date: "Dec 15, 2024",
      author: "John Smith",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500",
      category: "Buying Tips"
    },
    {
      id: 2,
      title: "How to Increase Your Property Value",
      excerpt: "Simple renovations that can significantly boost your property's market value...",
      date: "Dec 10, 2024",
      author: "Emma Wilson",
      image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=500",
      category: "Investment"
    },
    {
      id: 3,
      title: "Top Neighborhoods to Live in 2024",
      excerpt: "Discover the most up-and-coming neighborhoods for property investment...",
      date: "Dec 5, 2024",
      author: "Mike Brown",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500",
      category: "Neighborhoods"
    }
  ];

  return (
    <section className="blog">
      <div className="container">
        <h2 className="section-title">Latest Articles</h2>
        <p className="section-subtitle">Tips and insights from real estate experts</p>
        
        <div className="blog-grid">
          {posts.map((post) => (
            <div key={post.id} className="blog-card">
              <div className="blog-image">
                <img src={post.image} alt={post.title} />
                <span className="blog-category">{post.category}</span>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span><FiCalendar /> {post.date}</span>
                  <span><FiUser /> {post.author}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <button className="read-more">
                  Read More <FiArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;