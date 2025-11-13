import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 py-12 px-8 md:px-20 relative overflow-hidden">
      {/* background glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#00ffcc0a] to-transparent pointer-events-none"></div>

      <div className="mt-30 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 relative z-10">
        {/* Logo & About */}
        <div>
          <h2 className="text-3xl font-bold text-yellow-400 mb-4">CoinbaseX</h2>
          <p className="text-gray-400 text-sm mb-6 leading-relaxed">
            Your trusted gateway into the crypto world. Buy, sell, and manage
            digital currencies securely.
          </p>

          {/* Social Icons */}
          <div className="flex gap-5 mt-4">
            {[
              { icon: "fa-brands fa-x-twitter", label: "Twitter" },
              { icon: "fa-brands fa-instagram", label: "Instagram" },
              { icon: "fa-brands fa-linkedin", label: "LinkedIn" },
              { icon: "fa-brands fa-discord", label: "Discord" },
            ].map((social, index) => (
              <a
                key={index}
                href="#"
                aria-label={social.label}
                className="relative group"
              >
                <div className="bg-gradient-to-br from-gray-900 to-gray-800 w-11 h-11 flex items-center justify-center rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.5)] transform transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_8px_25px_rgba(0,255,204,0.6)]">
                  <i
                    className={`${social.icon} text-[20px] text-gray-300 group-hover:text-yellow-400 transition-all duration-300`}
                  ></i>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Products */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Products</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition">Exchange</li>
            <li className="hover:text-white transition">Wallet</li>
            <li className="hover:text-white transition">NFT Marketplace</li>
            <li className="hover:text-white transition">Crypto Card</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Company</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition">About</li>
            <li className="hover:text-white transition">Careers</li>
            <li className="hover:text-white transition">Press</li>
            <li className="hover:text-white transition">Legal & Privacy</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold mb-4 text-lg">Support</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-white transition">Help Center</li>
            <li className="hover:text-white transition">Contact Us</li>
            <li className="hover:text-white transition">API Docs</li>
            <li className="hover:text-white transition">Security</li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500 relative z-10">
        <p>
          © {new Date().getFullYear()} Coinbase. All rights reserved. Designed
          with 💎 for Web.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
