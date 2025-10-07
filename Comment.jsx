import React from 'react'

const Comment=({comment})=> {
  return (
    <div className='comment'>
<h4>{comment.email}</h4>
<p>{comment.comment}</p>
<small>{comment.date}</small>
    </div>
  )
}

export default Comment;