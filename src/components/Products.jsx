import React from "react"
import Footer from "./Footer"
const Products = () => {
  return (
    <>
<section className="py-16 bg-black text-white xl:px-20 lg:px-20 px-5" id="products">
  <div className="max-w-7xl mx-auto px-6 text-center">
    <h2 className="text-4xl font-bold mb-4">Product Highlights</h2>
    <p className="text-gray-400 mb-12">
      Discover the powerful tools and services that make Coinbase your trusted partner in the crypto world.
    </p>

    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
      {[
        {
          title: "Secure Trading Platform",
          desc: "Buy, sell, and manage 100+ cryptocurrencies with industry-leading protection.",
          icon: "🔒",
        },
        {
          title: "Coinbase Wallet",
          desc: "Store, swap, and explore Web3 securely — your keys, your crypto.",
          icon: "💼",
        },
        {
          title: "Coinbase Earn",
          desc: "Learn about new coins and earn crypto rewards through interactive lessons.",
          icon: "🎓",
        },
        {
          title: "Institutional Tools",
          desc: "Advanced trading and custody solutions for professional investors.",
          icon: "🏦",
        },
        {
          title: "Risk Management Hub",
          desc: "Practical tools and guides to help you trade smarter and reduce risk.",
          icon: "⚙️",
        },
        {
          title: "Global Support 24/7",
          desc: "Get expert assistance anytime, anywhere around the world.",
          icon: "🌎",
        },
      ].map((item, idx) => (
        <div
          key={idx}
          className="bg-[#111] border border-gray-800 p-8 rounded-2xl hover:border-indigo-500 hover:-translate-y-2 transition-all duration-300"
        >
          <div className="text-4xl mb-4">{item.icon}</div>
          <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
          <p className="text-gray-400 mb-4">{item.desc}</p>
          <button className="mt-auto text-indigo-400 hover:text-indigo-300 font-medium">
            Learn More →
          </button>
        </div>
      ))}
    </div>
  </div>
</section>
<Footer/>

    </>
    
  )
}

export default Products