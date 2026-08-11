"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

const AdminPostForm = () => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title === "") return toast.error("title is required");
    if (description === "") return toast.error("Discription is required");
    console.log({ title, description });
    router.replace("/");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <p className="text-sm text-gray-500">Add post details</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label htmlFor="title" className="flex flex-col text-sm text-gray-700">
          <span className="mb-1">Title</span>
          <input
            type="title"
            id="title"
            placeholder="Your post Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </label>
        <label
          htmlFor="description"
          className="flex flex-col text-sm text-gray-700"
        >
          <span className="mb-1">description</span>
          <input
            type="description"
            id="description"
            placeholder="Discription"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </label>
      </div>
      <button
        type="submit"
        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300 hover:cursor-pointer"
      >
        Add post
      </button>

     
    </form>
  );
};

export default AdminPostForm;
