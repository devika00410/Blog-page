import React from "react";
import Comment from "./Comment";


const CommentList=({comments})=>{
    return(
        <div className="comment-list">
            <h3>Comments({comments.length})</h3>
            {comments.length===0 ?(
                <p>No comments yet.Be the first to comment!</p>
            ):(comments.map(comment =>(
                <Comment key={comment.id} comment={comment}/>
            )))}
        </div>
    )
}

export default CommentList;