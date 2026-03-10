import React, { Component } from "react";

class PostsClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      posts: [],
      loading: true,
    };
  }

  componentDidMount() {
    fetch("https://jsonplaceholder.typicode.com/posts/")
      .then(res => res.json())
      .then(data => this.setState({ posts: data.slice(0,5), loading: false }))
      .catch(err => this.setState({ loading: false }));
  }

  render() {
    const { posts, loading } = this.state;
    if (loading) return <h3>Loading posts...</h3>;

    return (
      <div>
        <h2>First 5 Posts (Class Component)</h2>
        <ul>
          {posts.map(post => (
            <li key={post.id}>
              <strong>{post.title}</strong>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default PostsClass;