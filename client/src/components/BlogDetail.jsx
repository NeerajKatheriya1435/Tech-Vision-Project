import React from "react";
import { useParams, Link } from "react-router-dom";
import Layout from "../Layout/Layout";
import "../css/blogDetail.css";

const blogPosts = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1170&auto=format&fit=crop",
        title: "Getting Started with Web Development",
        content: `
      Web development is one of the most in-demand skills today. 
      Start with HTML, CSS, and JavaScript to build a strong foundation.
    `,
    },
    {
        id: 2,
        image: "https://gosharpener.com/content/uploads/photos/2024/10/sngine_c231b5ceffef422c6ff8a74d6e9c82c2.webp",
        title: "Top 5 Programming Languages in 2025",
        content: `
      Python, JavaScript, Java, C++, and Go are among the most in-demand programming languages in 2025.
    `,
    },
    {
        id: 3,
        image: "https://plus.unsplash.com/premium_photo-1681399975135-252eab5fd2db?q=80&w=1074&auto=format&fit=crop",
        title: "AI & Machine Learning Trends",
        content: `
      Generative AI, NLP, and computer vision are shaping the future of AI. Explore opportunities in AI/ML now.
    `,
    },
];

const BlogDetail = () => {
    const { id } = useParams();
    const blogId = parseInt(id);
    const blog = blogPosts.find((post) => post.id === blogId);

    if (!blog) {
        return (
            <Layout>
                <div className="blog-not-found">
                    <h2>Blog Not Found</h2>
                    <Link to="/blog" className="back-btn">← Back to Blog</Link>
                </div>
            </Layout>
        );
    }

    const currentIndex = blogPosts.findIndex((post) => post.id === blogId);
    const prevBlog = blogPosts[currentIndex - 1];
    const nextBlog = blogPosts[currentIndex + 1];

    return (
        <Layout>
            <section className="blog-detail-container">
                <img src={blog.image} alt={blog.title} className="blog-detail-image" />
                <h1 className="blog-detail-title">{blog.title}</h1>
                <div
                    className="blog-detail-content"
                    dangerouslySetInnerHTML={{ __html: blog.content }}
                />

                <div className="blog-navigation">
                    <Link
                        to={prevBlog ? `/blog/${prevBlog.id}` : "#"}
                        className={`nav-btn prev-btn ${!prevBlog ? "disabled" : ""}`}
                        onClick={(e) => !prevBlog && e.preventDefault()}
                    >
                        ← Previous
                    </Link>
                    <Link
                        to={nextBlog ? `/blog/${nextBlog.id}` : "#"}
                        className={`nav-btn next-btn ${!nextBlog ? "disabled" : ""}`}
                        onClick={(e) => !nextBlog && e.preventDefault()}
                    >
                        Next →
                    </Link>
                </div>
            </section>
        </Layout>
    );
};

export default BlogDetail;
