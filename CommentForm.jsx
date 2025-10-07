import React, { useState } from 'react'

const CommentForm = ({ onAddComment }) => {
    const [email, setEmail] = useState('')
    const [comment, setComment] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();

        if (email.trim() === ' ' || comment.trim() === " ") {
            alert("Please fill in both fields")
            return;
        }

        // To create a new comment
        const newComment = {
            id: Date.now(), email: email, comment: comment, date: new Date().toLocaleDateString()
        };
        onAddComment(newComment)

        // To clear the form

        setEmail('');
        setComment('');
    };

    return (
        <form onSubmit={handleSubmit} className='comment-form'>
            <div>
                <input type='email' placeholder='Your email' value={email}
                    onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div>
                <input type='text' placeholder='Write your comment' value={comment}
                    onChange={(e) => setComment(e.target.value)} rows='4' />
            </div>
            <button type='submit'>Post Comment</button>
        </form>
    )
}

export default CommentForm;