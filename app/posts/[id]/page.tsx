"use client";

import AddCommentForm from "@/components/comments/AddCommentForm";
import CommentItem from "@/components/comments/CommentsItem";
import { TPost } from "@/utils/Type";
import axios from "axios";
import { use, useEffect, useState } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

const PostsPage = ({ params }: PageProps) => {
  const { id } = use(params);
  const [post, setPost] = useState<TPost | null>(null);
  const [comments, setComments] = useState<string[]>([]);

  const getPost = async () => {
    try {
      const res = await axios.get<TPost>(`https://dummyjson.com/posts/${id}`);
      setPost(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getPost();
  }, [id]);

  const handleAddComment = (comment: string) => {
    setComments((prevComments) => [...prevComments, comment]);
  };

  if (!post) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  return (
    <>
      <div className="container mx-auto px-4">
        <div className="my-4 mx-auto p-6 w-full md:w-2/3 lg:w-1/4 bg-white border border-blue-200 rounded-2xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-shadow duration-300 ease-in-out">
          <h2 className="text-xl font-bold text-blue-900 mb-3">{post.title}</h2>
          <p className="text-sm text-red-700 leading-relaxed">{post.body}</p>
        </div>

        <AddCommentForm onAddComment={handleAddComment} />

        <div className="mt-6 max-w-2xl mx-auto bg-white border border-slate-200 rounded-3xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Comments</h3>
          {comments.length === 0 ? (
            <p className="text-slate-600">
              No comments yet. Be the first to add one.
            </p>
          ) : (
            comments.map((comment, index) => (
              <CommentItem key={index} comment={comment} />
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default PostsPage;
