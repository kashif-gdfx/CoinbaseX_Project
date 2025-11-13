import React from "react";
import { Cpu, Shield, TrendingUp, Repeat } from "lucide-react";
import { Laptop, Clock, Network, FileText, Wallet } from "lucide-react";
import girlimg from "/src/assets/girlimg.png";
import Footer from "./Footer";

const Services = () => {
  const features = [
    {
      icon: <Cpu className="w-10 h-10 text-cyan-400" />,
      title: "Easy Communication",
      desc: "Stay connected with our secure and fast blockchain integration.",
    },
    {
      icon: <Shield className="w-10 h-10 text-cyan-400" />,
      title: "Safe Funds",
      desc: "Your funds are protected with top-level encryption and secure storage.",
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-cyan-400" />,
      title: "Rising Profit",
      desc: "Smart analytics help you track and grow your crypto investments.",
    },
    {
      icon: <Cpu className="w-10 h-10 text-cyan-400" />,
      title: "Easy Integration",
      desc: "Integrate wallet APIs easily with developer-friendly tools.",
    },
    {
      icon: <Repeat className="w-10 h-10 text-cyan-400" />,
      title: "Easy Exchange",
      desc: "Exchange crypto instantly across multiple currencies securely.",
    },
  ];

  const features2 = [
    {
      icon: <Laptop className="w-10 h-10 text-blue-600" />,
      title: "Multiple Devices",
      desc: "Hover mouse here to see backend content. Lorem ipsum dolor sit amet.",
    },
    {
      icon: <Clock className="w-10 h-10 text-blue-600" />,
      title: "Auto Reminder",
      desc: "Hover mouse here to see backend content. Lorem ipsum dolor sit amet.",
    },
    {
      icon: <Network className="w-10 h-10 text-blue-600" />,
      title: "Connect To Bank",
      desc: "Hover mouse here to see backend content. Lorem ipsum dolor sit amet.",
    },
    {
      icon: <FileText className="w-10 h-10 text-blue-600" />,
      title: "Extra Features",
      desc: "Folly words widow one downs few age every seven. If miss part by fact he park just shew.",
    },
    {
      icon: <Wallet className="w-10 h-10 text-blue-600" />,
      title: "Premium Account",
      desc: "Folly words widow one downs few age every seven. If miss part by fact he park just shew.",
    },
  ];

  return (
    <>
      {/* ---- Hero / Image Section ---- */}
      <section className="w-full bg-black py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left Image */}
          <div className="flex justify-center w-full lg:w-1/2">
            <img
              src={girlimg}
              alt="Crypto Illustration"
              className="rounded-2xl w-[90%] sm:w-[400px] lg:w-[500px] h-auto object-cover transition-transform duration-500 hover:scale-110"
            />
          </div>

          {/* Right Text */}
          <div className="w-full lg:w-1/2 text-white">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-center lg:text-left">
              Our Services
            </h1>
            <p className="text-yellow-400 text-xl font-semibold mb-3 text-center lg:text-left">
              Connection
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold leading-tight text-center lg:text-left mb-6">
              Transactions <br /> Connected <br /> Around The World
            </h2>
            <p className="text-gray-300 text-base leading-relaxed text-center lg:text-left">
              Imagine was you removal raising gravity. Unsatiable understood or
              expression dissimilar so sufficient. Its party every heard and event
              gay. Advice he indeed things adieus in number so uneasy. To many
              four fact in he fail. My hung it quit next do of. It fifteen charmed
              by private savings it mr. Favourable cultivated alteration entreaties yet met sympathize.
            </p>
          </div>
        </div>
      </section>

      {/* ---- Why Choose Us Section ---- */}
      <section className="bg-gradient-to-br from-[#000007] via-[#010210] to-[#000000] text-white py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-yellow-400 text-xl font-semibold mb-3">Why Choose Us</p>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Evolve Your Wallet Product <br /> With Our Services
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Manage your assets easily, securely and efficiently. Join our ecosystem
            of financial freedom with next-gen blockchain technology.
          </p>
          <button className="bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(250,204,21,0.6)]">
            Explore More
          </button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-16 max-w-6xl mx-auto">
          {features.map((item, i) => (
            <div
              key={i}
              className="bg-white text-black rounded-2xl p-6 hover:bg-yellow-400 transition-all duration-500 transform hover:-translate-y-2 shadow-md"
            >
              <div className="flex justify-center mb-4 transition-transform duration-500 hover:scale-110">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-black">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---- Platform Features Section ---- */}
      <section className="bg-black text-center py-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto mb-14">
          <p className="text-yellow-400 text-xl font-semibold mb-2">Services</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Platform Features
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features2.map((item, i) => (
            <div
              key={i}
              className="bg-white hover:bg-yellow-300 p-8 border border-gray-200 rounded-2xl shadow-sm transition-all duration-500 hover:-translate-y-2"
            >
              <div className="flex justify-center mb-4 transition-transform duration-300 hover:scale-110">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Services;
