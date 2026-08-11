"use client";

import Pagenation from "@/components/Pagenation/Pagenation";
import PostItem from "@/components/postitem/PostItem";
import SearchPostInput from "@/components/SearchPostInput/SearchPostInput";
import { TPost } from "@/utils/Type";
import axios from "axios";
import { useEffect, useState } from "react";

const PostsPage = () => {
  const [posts, setPosts] = useState<TPost[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const getPosts = async () => {
    try {
      const res = await axios.get("https://dummyjson.com/posts");
      setPosts(res.data.posts);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  const totalPages = Math.max(1, Math.ceil(posts.length / postsPerPage));
  const pageStart = (currentPage - 1) * postsPerPage;
  const visiblePosts = posts.slice(pageStart, pageStart + postsPerPage);

  return (
    <div className="container m-auto px-4">
      <SearchPostInput />
      <div className="container m-auto px-4">
        <div className="flex items-center justify-center flex-wrap gap-7">
          {visiblePosts.map((post) => (
            <PostItem key={post.id} post={post} />
          ))}
        </div>
      </div>
      <Pagenation
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default PostsPage;
