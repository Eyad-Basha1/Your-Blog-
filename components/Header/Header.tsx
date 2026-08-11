"use client";
import Link from "next/link";
import Navbar from "../Navbar/Navbar";
import { IoMdMenu } from "react-icons/io";
import { useState } from "react";
import { MdClose } from "react-icons/md";
import { IoMenu } from "react-icons/io5";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <header className="fixed top-0 bg-white/95 w-full backdrop-blur-sm shadow-sm z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <span className="text-2xl font-bold text-gray-600">Your Blog</span>
            </Link>
            <Navbar />
            <button
              className="md:hidden"
              onClick={() => setIsOpen((prev) => !prev)}
            >
              {isOpen ? (
                <MdClose className="w-6 h-6" />
              ) : (
                <IoMenu className="w-6 h-6" />
              )}
            </button>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/login"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-800 text-white rounded-md inline-flex items-center justify-center"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-800 text-white rounded-md inline-flex items-center justify-center"
              >
                Register
              </Link>
            </div>
          </div>
          {isOpen && (
            <nav className="md:hidden flex items-center flex-col space-y-3 mt-4 pb-4">
              <Link
                className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
                href={"/#"}
              >
                Home
              </Link>
              <Link
                className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
                href={"/posts"}
              >
                Posts
              </Link>
              <Link
                className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
                href={"/posts/search"}
              >
                Search
              </Link>
              <Link
                className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
                href={"/about"}
              >
                About
              </Link>
              <Link
                className="text-gray-700 hover:text-blue-600 transition-colors capitalize"
                href={"/admin"}
              >
                Admin
              </Link>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
