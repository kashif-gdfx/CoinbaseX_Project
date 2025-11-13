import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import coin2 from "/src/assets/coin2.png";
import Footer from "./Footer";

const coins = [
  { name: "Bitcoin", icon: "🟠", price: 9958480.4, change: -0.86 },
  { name: "Ethereum", icon: "🔵", price: 354274.11, change: -2.05 },
  { name: "Tether", icon: "🟢", price: 88.2, change: 0.02 },
  { name: "XRP", icon: "⚫", price: 230.56, change: -0.6 },
  { name: "BNB", icon: "🟡", price: 97960.54, change: -2.75 },
  { name: "Solana", icon: "🟣", price: 17191.19, change: -3.09 },
];

const Hero = () => {
  const [showContent, setShowContent] = useState(false);
  const [crypto, setCrypto] = useState(coins);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCrypto((prev) =>
        prev.map((coin) => {
          const randomChange = (Math.random() - 0.5) * 0.5;
          const newPrice = coin.price * (1 + randomChange / 100);
          const newChange = randomChange.toFixed(2);
          return { ...coin, price: newPrice, change: parseFloat(newChange) };
        })
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* ---------- HERO SECTION ---------- */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/src/assets/crypto-bg.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/50"></div>

        {showContent && (
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
            <h1
              className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-typing overflow-hidden whitespace-normal sm:whitespace-nowrap"
              style={{
                animation: "typing 4s steps(40, end) infinite",
              }}
            >
              Coinbase Your Trusted Partner <br className="hidden sm:block" />
              for Crypto Trading and Support
            </h1>

            <button className="mt-6 bg-yellow-400 hover:bg-yellow-300 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 text-sm sm:text-base md:text-lg">
              Get Started
            </button>
          </div>
        )}
      </section>

      {/* ---------- ABOUT CRYPTO SECTION ---------- */}
      <section className="relative flex flex-col lg:flex-row gap-10 bg-black min-h-screen overflow-hidden px-6 lg:px-20 py-10">
        <div className="lg:w-[50%] text-white">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-center lg:text-left">
            The Basics about Cryptocurrency
          </h1>
          <p className="text-base sm:text-lg mt-6">
            Cryptocurrency comes under many names. You have probably read about
            some of the most popular types of cryptocurrencies such as Bitcoin,
            Litecoin, and Ethereum. <br />
            Cryptocurrencies are increasingly popular alternatives for online
            payments...
          </p>

             <p className="text-base sm:text-lg mt-6">
            Cryptocurrency comes under many names. You have probably read about
            some of the most popular types of cryptocurrencies such as Bitcoin,
            Litecoin, and Ethereum. <br />
            Cryptocurrencies are increasingly popular alternatives for online
            payments...
          </p>

             <p className="text-base sm:text-lg mt-6">
            Cryptocurrency comes under many names. You have probably read about
            some of the most popular types of cryptocurrencies such as Bitcoin,
            Litecoin, and Ethereum. <br />
            Cryptocurrencies are increasingly popular alternatives for online
            payments...
          </p>
            <p className="text-base sm:text-lg mt-6">
            Cryptocurrency comes under many names. You have probably read about
            some of the most popular types of cryptocurrencies such as Bitcoin,
            Litecoin, and Ethereum. <br />
            Cryptocurrencies are increasingly popular alternatives for online
            payments...
          </p>

          <p className="text-base sm:text-lg mt-6">
            In January 2009, bitcoin was created by pseudonymous developer
            Satoshi Nakamoto...
          </p>
        </div>

        <div className="flex flex-col items-center justify-center lg:w-[50%]">
          <img
            src={coin2}
            alt=""
            className="mt-10 rounded-3xl w-[90%] sm:w-[500px] h-auto"
          />

          <div className="relative mt-8 w-[90%] sm:w-[400px]">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="rounded-3xl w-full h-auto object-cover"
            >
              <source src="/src/assets/video2.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* ---------- LIVE COIN RATE SECTION ---------- */}
      <div className="flex flex-col lg:flex-row justify-center items-center gap-10 bg-black py-16 px-6">
        <div className="text-white text-center lg:text-left lg:w-[40%]">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold">
            Explore crypto like Bitcoin, Ethereum, and Dogecoin
          </h1>
          <p className="pt-4 text-gray-300 text-sm sm:text-base">
            Simply and securely buy, sell, and manage hundreds of
            cryptocurrencies.
          </p>

          <button className="hover:bg-yellow-200 mt-6 font-semibold rounded-2xl px-6 py-3 bg-yellow-400 text-black">
            See More Assets
          </button>
        </div>

        <div className="bg-gray-900 text-white p-6 rounded-3xl w-full sm:w-[400px]">
          <div className="flex flex-wrap justify-center gap-3 mb-6 font-semibold text-sm">
            <button className="bg-gray-800 px-3 py-1 rounded-full">
              Tradable
            </button>
            <button className="text-gray-400">Top gainers</button>
            <button className="text-gray-400">New on Coinbase</button>
          </div>

          <div className="flex flex-col gap-4">
            {crypto.map((coin) => (
              <div
                key={coin.name}
                className="flex items-center justify-between text-sm sm:text-base"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{coin.icon}</span>
                  <span className="font-semibold">{coin.name}</span>
                </div>

                <div className="text-right">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={coin.price}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      transition={{ duration: 0.3 }}
                      className="font-semibold"
                    >
                      ₹
                      {coin.price.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </motion.p>
                  </AnimatePresence>
                  <span
                    className={`text-xs sm:text-sm ${
                      coin.change >= 0 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {coin.change >= 0 ? "↑" : "↓"} {Math.abs(coin.change)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- PLANS SECTION ---------- */}
      <div className="text-center bg-black py-10">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white">
          Discover the best of <br />
          <span className="text-yellow-400 font-extrabold">Coinbae</span>
        </h1>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-8 bg-black pb-20">
        {["Basic", "Preferred", "Premium"].map((plan) => (
          <div
            key={plan}
            className="hover:scale-105 transition-all duration-500 ease-in-out text-center rounded-2xl shadow-lg shadow-yellow-500/50 bg-gray-500 text-black w-[280px] sm:w-[300px] h-auto p-6"
          >
            <h1 className="text-2xl sm:text-3xl font-bold">{plan}</h1>
            <p className="mt-6 font-semibold text-lg">Monthly price</p>
            <span>$4.99/per month</span>
            <p className="mt-6 font-semibold">Zero trading fee</p>
            <span>Up to 500$</span>
            <p className="mt-6 font-semibold">Account protection</p>
            <span>$1000 coverage</span>
            <div className="text-yellow-400 underline mt-6">
              <a href="">Read More</a>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </>
  );
};

export default Hero;
