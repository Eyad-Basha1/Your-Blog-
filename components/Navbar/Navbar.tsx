import Link from "next/link";

const Navbar = () => {
  return (
    <>
      <nav className="hidden md:flex items-center space-x-8">
        <Link
          className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
          href="/#"
        >
          Home
        </Link>
        <Link
          className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
          href="/about"
        >
          About
        </Link>
        <Link
          className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
          href="/posts"
        >
          posts
        </Link>
        <Link
          className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
          href="/posts/search"
        >
          Search
        </Link>
        <Link
          className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
          href="/admin"
        >
          Admin
        </Link>
        
      </nav>
    </>
  );
};

export default Navbar;
