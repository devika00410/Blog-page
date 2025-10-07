import React, { useState } from 'react';
import CommentForm from '../CommentComponents/CommentForm';
import CommentList from '../CommentComponents/CommentList';
import './Blog.css'

const Blog = () => {
    const [comments, setComments] = useState([])
    const handleAddComment = (newComment) => {
        setComments([newComment, ...comments])
    }
    const blogContent = {
        title: "Exploring the Beautiful Beaches of Bali",
        author: "Travel Explorer",
        date: "January 15, 2024",
        category: "Travel & Adventure",
        image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    }

    return (
        <div className="blog-container">
            <header className="blog-header">
                <div className="blog-category">{blogContent.category}</div>
                <h1 className="blog-title">{blogContent.title}</h1>
                <div className="blog-meta">
                    <span className='blog-author'>By {blogContent.author}</span>
                    <span className='blog-date'>{blogContent.date}</span>
                </div>
            </header>

            <div className="featured-image">
                <img src={blogContent.image} alt={blogContent.title} />
            </div>

            <article className='blog-content'>
                <p>Bali, the Island of the Gods, is known for its stunning beaches, vibrant culture, and warm hospitality. During my recent trip, I discovered some hidden gems that every traveler should experience.</p>
                
                <h3>Best Beaches to Visit</h3>
                <p><strong>Kuta Beach:</strong> Perfect for beginners learning to surf. The sunset here is absolutely breathtaking!</p>
                <p><strong>Nusa Dua:</strong> Crystal clear waters and white sandy beaches make this ideal for swimming and snorkeling.</p>
                <p><strong>Jimbaran Bay:</strong> Famous for its seafood restaurants right on the beach. Enjoy fresh grilled fish while watching the sunset.</p>
                
                <h3>Local Culture & Traditions</h3>
                <p>Balinese culture is rich with traditions. Don't miss the traditional dance performances and temple ceremonies. The locals are incredibly friendly and always willing to share their culture with visitors.</p>
                
                <h3>Travel Tips</h3>
                <ul>
                    <li>Rent a scooter to explore the island freely</li>
                    <li>Try local food at warungs (small local restaurants)</li>
                    <li>Respect temple customs - wear appropriate clothing</li>
                    <li>Learn a few basic Indonesian phrases</li>
                    <li>Carry cash as many places don't accept cards</li>
                </ul>
                
                <p>Bali is more than just a destination; it's an experience that stays with you forever. The combination of natural beauty, rich culture, and warm people makes it a must-visit for every traveler.</p>
            </article>

            <section className='comments-section'>
                <CommentForm onAddComment={handleAddComment} />
                <CommentList comments={comments} />
            </section>
        </div>
    )
}

export default Blog;