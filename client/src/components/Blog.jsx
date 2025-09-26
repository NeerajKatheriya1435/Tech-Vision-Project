import React, { useState } from "react";
import Layout from "../Layout/Layout";
import "../css/blog.css";

const Blog = () => {
    const [search, setSearch] = useState("");

    const blogPosts = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1170&auto=format&fit=crop",
            title: "Getting Started with Web Development",
            content:
                "Learn the basics of HTML, CSS, and JavaScript to kickstart your journey as a web developer. This guide will help you understand the fundamentals step by step.",
        },
        {
            id: 2,
            image: "https://gosharpener.com/content/uploads/photos/2024/10/sngine_c231b5ceffef422c6ff8a74d6e9c82c2.webp",
            title: "Top 5 Programming Languages in 2025",
            content:
                "Choosing the right programming language can shape your career. Here’s a list of the most in-demand languages and why you should consider learning them.",
        },
        {
            id: 3,
            image: "https://plus.unsplash.com/premium_photo-1681399975135-252eab5fd2db?q=80&w=1074&auto=format&fit=crop",
            title: "AI & Machine Learning Trends",
            content:
                "Artificial Intelligence and Machine Learning are changing the world. Discover the latest trends and technologies driving innovation in this field.",
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1170&auto=format&fit=crop",
            title: "Frontend vs Backend Development",
            content:
                "Understand the differences between frontend and backend development and which career path might be right for you.",
        },
    ];

    // Filter blogs based on search input
    const filteredPosts = blogPosts.filter(
        (post) =>
            post.title.toLowerCase().includes(search.toLowerCase()) ||
            post.content.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Layout>
            <section className="blog-hero">
                <h1>Our <span>Blog</span></h1>
                <p>Read the latest articles, tutorials, and updates from Techvision Technologies.</p>

                {/* 🔍 Search Bar */}
                <input
                    id="search"
                    type="text"
                    className="blog-search"
                    placeholder="Search blog..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </section>

            <section className="blog-container">
                {filteredPosts.length > 0 ? (
                    filteredPosts.map((post) => (
                        <div className="blog-card" key={post.id}>
                            <img src={post.image} alt={post.title} className="blog-image" />
                            <div className="blog-content">
                                <h2>{post.title}</h2>
                                <p>{post.content}</p>
                                <a href={`/blog/${post.id}`} className="read-more">Read More →</a>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="no-results">No blogs found for "{search}"</p>
                )}
            </section>
        </Layout>
    );
};

export default Blog;
