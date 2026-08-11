import { TPost } from "@/utils/Type";
import Link from "next/link";
interface IpostProps {
  post: TPost;
}
const PostItem = ({ post }: IpostProps) => {
  return (
    <div
      className="p-6 md:w-2/5 lg:w-1/4 bg-white border border-blue-200 rounded-2xl shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-shadow duration-300 ease-in-out"
      key={post.id}
    >
      <h2 className="text-xl font-bold text-blue-900 line-clamp-1 mb-3">
        {post.title}
      </h2>
      <p className="text-sm text-red-700 line-clamp-3 leading-relaxed">
        {post.body}
      </p>
      <Link className="bg-blue-500 hover:bg-blue-400 text-white font-semibold py-1 px-3 text-xs border-b-2 border-blue-700 hover:border-blue-500 rounded" href={`/posts/${post.id}`}>Read more ...</Link>
    </div>
  );
};

export default PostItem;
