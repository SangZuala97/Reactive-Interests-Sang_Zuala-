import React from "react";

const Hero = () => {
  return (
    <div
      className="hero min-h-[50vh] bg-opacity-1 relative"
      style={{
        backgroundImage:
          "url(https://artrovogundam.com/cdn/shop/articles/foxunno-t7g4GY-y6tI-unsplash.jpg?v=1725696549&width=2200)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        backgroundBlendMode: "overlay",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content flex items-center justify-center text-neutral-content text-center">
        <div className="max-w-md">
          <h1 className="mb-5 text-5xl font-bold text-white">Welcome to My Gundam World</h1>
          <p className="mb-5 text-white font-bold text- 3xl">
             Explore the passion, creativity, and stories behind my favorite Gundam builds.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
