import React, { Component } from 'react'

interface Post{
    id: number;
    title: string;
    content: string;
    author: string;
}
interface Props{
    post: Post;
}
export default class DetailPost extends Component <Props>{
  render() {
    const { id, title, content, author } = this.props.post;
    return (
      <div style={{marginBottom:"30px"}}>
        <p><s>ID: </s>{id}</p>
        <p><s>Title: </s>{title}</p>
        <p><s>Content: </s>{content}</p>
        <p><s>Author: </s>{author}</p>
        <hr />
      </div>
    )
  }
}
