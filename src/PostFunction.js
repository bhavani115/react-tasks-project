import React, { useState, useEffect } from "react";

function PostFunction() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/1")
      .then(res => res.json())
      .then(data => { setPost(data); setLoading(false); })
      .catch(err => setLoading(false));
  }, []);

  if (loading) return <h3>Loading post...</h3>;

  return (
    <div>
      <h2>Single Post (Function Component)</h2>
      <strong>{post.title}</strong>
      <p>{post.body}</p>
    </div>
  );
}

export default PostFunction;