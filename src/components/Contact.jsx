import React from 'react'
import { ImLocation2 } from "react-icons/im";
import { useState } from "react";
import { Monitor, Send, Layers, Plus, Minus } from "lucide-react";
import { Mail, Phone } from "lucide-react";
import Footer from './Footer';

const Contact = () => {



    const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      icon: <Monitor size={22} />,
      question: "How does fintech differ from traditional banking?",
      answer:
        "Fintech uses modern technologies like AI, APIs, and blockchain to make banking faster and more accessible, while traditional banking relies on older, manual systems.",
    },
    {
      icon: <Send size={22} />,
      question: "How does mobile banking work?",
      answer:
        "Mobile banking allows users to perform financial transactions through smartphone apps with secure encryption, eliminating the need for physical visits to banks.",
    },
    {
      icon: <Layers size={22} />,
      question: "How do cryptocurrencies work?",
      answer:
        "Cryptocurrencies use blockchain technology to record decentralized and transparent transactions without intermediaries like banks.",
    },
  ]
  return (
    <>
 
  
{/* ------>faq section-----> */}


 

    {/* ----->Contact form------> */}

    <section className="bg-black text-white py-20 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        {/* LEFT SIDE */}
        <div>
          <p className="text-yellow-400 font-semibold mb-2 text-2xl">Contact Us</p>
          <h2 className="text-4xl font-bold mb-4 leading-snug">
            Get In Touch With Us!
          </h2>
          <p className="text-gray-400 mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus,
            luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-yellow-400/10 p-3 rounded-xl text-yellow-400">
                <Phone size={22} />
              </div>
              <div>
                <p className="font-semibold text-lg">Office Phone Number</p>
                <p className="text-gray-400">+1 (907) 487-4575</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-yellow-400/10 p-3 rounded-xl text-yellow-400">
                <Mail size={22} />
              </div>
              <div>
                <p className="font-semibold text-lg">Office Email</p>
                <p className="text-gray-400">Fintechmanagement@info.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <form className="space-y-5 bg-zinc-900 p-8 rounded-2xl border border-zinc-800 shadow-lg shadow-yellow-400/5">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Name
            </label>
            <input
              type="text"
              className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:border-yellow-400 outline-none text-white"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Email
            </label>
            <input
              type="email"
              className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:border-yellow-400 outline-none text-white"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-300">
              Your Message (optional)
            </label>
            <textarea
              rows="5"
              className="w-full p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:border-yellow-400 outline-none text-white resize-none"
              placeholder="Type your message..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black font-semibold py-3 rounded-lg hover:bg-yellow-300 transition-all duration-300"
          >
            Submit
          </button>
        </form>
      </div>
    </section>



    <section className="pt-10 bg-black text-white py-20 px-6 md:px-16 relative overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Accordion */}
        <div className="space-y-6">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 cursor-pointer hover:border-yellow-400 transition-all duration-300"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3 text-lg font-medium">
                  <span className="text-yellow-400">{item.icon}</span>
                  {item.question}
                </div>
                <div className="text-yellow-400">
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </div>
              <div
                className={`overflow-hidden transition-all duration-500 ${
                  openIndex === index ? "max-h-40 mt-3" : "max-h-0"
                }`}
              >
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Heading */}
        <div className="md:pl-10">
          <p className="text-yellow-400 font-semibold mb-2 text-xl">FAQ</p>
          <h2 className="text-4xl font-bold leading-snug mb-4">
            Frequently Asked <br /> Questions
          </h2>
          <p className="text-gray-400 leading-relaxed">
            We’ve gathered the most common questions about our platform, fintech,
            and cryptocurrency. If you still have any doubts, feel free to reach
            out to our support team for personalized help.
          </p>
        </div>
      </div>

      {/* Background effect */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(255,255,0,0.1),transparent_60%)]" />
    </section>

 <section className="bg-black py-20 px-6">
  <div className="text-center mb-12">
    <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">
      Our Offices
    </h2>
    <p className="text-gray-300 text-base md:text-lg">
      Find us across different locations in the USA
    </p>
  </div>

  <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-10 flex-wrap">
    {/* New Jersey */}
    <div className="hover:-translate-y-2 transition-all duration-300 ease-in-out rounded-xl p-6 border border-gray-600 w-full sm:w-[320px] bg-white text-center shadow-md">
      <ImLocation2 className="mx-auto h-10 w-10 text-[#16476A] mb-3" />
      <h3 className="text-xl font-semibold mb-2">New Jersey Office</h3>
      <p className="text-gray-700 text-sm">
        92 Pinewood Rd, Toms River, <br /> New Jersey (NJ), 08753
      </p>
    </div>

    {/* California */}
    <div className="hover:-translate-y-2 transition-all duration-300 ease-in-out rounded-xl p-6 border border-gray-600 w-full sm:w-[320px] bg-white text-center shadow-md">
      <ImLocation2 className="mx-auto h-10 w-10 text-[#16476A] mb-3" />
      <h3 className="text-xl font-semibold mb-2">California Office</h3>
      <p className="text-gray-700 text-sm">
        8945 Ashwell Way, Elk Grove, <br /> California (CA), 95624
      </p>
    </div>

    {/* Nevada */}
    <div className="hover:-translate-y-2 transition-all duration-300 ease-in-out rounded-xl p-6 border border-gray-600 w-full sm:w-[320px] bg-white text-center shadow-md">
      <ImLocation2 className="mx-auto h-10 w-10 text-[#16476A] mb-3" />
      <h3 className="text-xl font-semibold mb-2">Nevada Office</h3>
      <p className="text-gray-700 text-sm">
        92 Pinewood Rd, Toms River, <br /> New Jersey (NJ), 08753
      </p>
    </div>
  </div>
</section>


 <div className="bg-black w-full  py-20 px-6 flex flex-col items-center justify-center text-center">
  <h2 className="font-extrabold text-4xl md:text-6xl text-white mb-4">
    Join the Connect
  </h2>

  <p className="text-white text-base md:text-lg leading-relaxed mb-8 max-w-2xl">
    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
    <br className="hidden md:block" />
    Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
  </p>

  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-xl">
    <input
      type="email"
      placeholder="sample@mail.com"
      className="bg-white w-full sm:w-[400px] px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
    <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-md transition-all w-full sm:w-auto">
      Subscribe
    </button>
  </div>
</div>

    <Footer/>
    </>
  )
}

export default Contact
