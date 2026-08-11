import Image from "next/image";

const Hero = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between mt-16">
      <div className="flex flex-col items-center md:items-start gap-8">
        <h2 className="text-8xl font-bold text-blue-500 text-center md:text-left">
          Discover & Learn
        </h2>
        <p className="text-gray-700 max-w-2xl text-center md:text-left">
          Explore insightful articles, expert tutorials, and the latest trends in tech and web development. Stay ahead with our daily updates and deep dives!
        </p>
      </div>
      <div>
        <Image src="/mylogo.jpg" alt="hero" width={500} height={500} />
      </div>
    </div>
  );
};

export default Hero;