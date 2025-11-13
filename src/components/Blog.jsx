import React from 'react'
import Footer from './Footer';

const Blog = () => {

    const blogPosts = [
  {
    img: "/src/assets/blog1.jpg",
    title: "The Role of AI in Fintech: Opportunities and Challenges",
    date: "May 14, 2023",
    comments: "No Comments",
    desc: "Her old collecting she considered discovered. So at parties he warrant oh staying. Square new horses and put better end....",
    btn: "Read More",
  },
  {
    img: "/src/assets/blog2.jpg",
    title: "Investing in Fintech: Is it the Right Move for Your Portfolio?",
    date: "May 14, 2023",
    comments: "No Comments",
    desc: "Her old collecting she considered discovered. So at parties he warrant oh staying. Square new horses and put better end....",
    btn: "Read More",
  },
  {
    img: "/src/assets/blog3.jpg",
    title: "Investing in your financial well-being",
    date: "May 15, 2023",
    comments: "2 Comments",
    desc: "Empowering you with financial control. Take charge of your future with secure and fast payments.",
    btn: "Get Started",
  },
  {
    img: "/src/assets/blog4.jpg",
    title: "Paradex Cash Card: Secure Digital Payments",
    date: "May 15, 2023",
    comments: "No Comments",
    desc: "$250,000 of FDIC insurance. Simple, safe and smart way to manage your transactions.",
    btn: "Order Now",
  },
];
  return (
    <>
     <section className="bg-black py-20 px-6 md:px-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-6xl font-bold text-white mb-3">Latest Insights</h2>
        <p className="text-white max-w-2xl mx-auto">
          Explore articles, news, and updates from the world of finance and technology.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {blogPosts.map((post, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500"
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-60 object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-6 text-left">
              <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 transition">
                {post.title}
              </h3>
              <p className="text-sm text-gray-400 mb-3">
                {post.date} &nbsp;/&nbsp; {post.comments}
              </p>
              <p className="text-gray-600 text-sm mb-4">{post.desc}</p>

              <button className="bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-blue-700 transition">
                {post.btn}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Extra Section Below */}
      <div className="text-center mt-16">
        <h3 className="text-3xl font-bold text-white mb-4">
          Discover More Products
        </h3>
        <p className="text-gray-100 mb-6">
          Learn about our newest innovations and financial tools.
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          View All Articles
        </button>
      </div>

 <div className="w-full  py-20 px-6 flex flex-col items-center justify-center text-center">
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

    </section>
<Footer/>
  
    </>
  )
}

export default Blog
