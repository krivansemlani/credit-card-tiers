import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export default function SweetSpotTier() {
  useEffect(() => {
    // ✅ Animate title
    gsap.fromTo(
      ".sweet-title",
      { opacity: 0, x: 100 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".sweet-title",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // ✅ Animate cards
    gsap.fromTo(
      ".card-item",
      { opacity: 0, x: -100 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power2.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".card-item",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div className="sweet-spot-section relative min-h-screen">
      {/* ✅ Background */}
      <div
        className="bg-gradient-to-br from-sky-50 via-sky-100 to-blue-200 absolute inset-0 z-10"
        style={{
          clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
        }}
      />

      {/* ✅ Content */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-16 py-8 md:py-16">
        <div className="max-w-7xl mx-auto">
          {/* Mobile stacked / Desktop side by side */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-12">
            
          

            {/* ✅ Right: Card List */}
            <div className="flex-1 lg:max-w-lg">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border border-white/50 shadow-lg">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center lg:text-left">
                  My Top Picks
                </h3>

                <div className="space-y-3 sm:space-y-4">
                  {[
                    { name: "Chase Freedom Unlimited", benefit: "1.5% on everything", color: "bg-blue-100 text-blue-800" },
                    { name: "Discover IT Cash Back", benefit: "5% rotating categories + 1st yr match", color: "bg-green-100 text-green-800" },
                    { name: "Amex EveryDay", benefit: "2X groceries (no limit)", color: "bg-purple-100 text-purple-800" }
                  ].map((card, i) => (
                    <div key={i} className="card-item">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3 sm:p-4 bg-white/50 rounded-xl border border-white/30 hover:bg-white/70 transition-all duration-300 gap-2 sm:gap-0">
                        <div className="flex-1">
                          <div className="font-bold text-gray-900 text-sm sm:text-base">{card.name}</div>
                          <div className="text-xs sm:text-sm text-gray-600">{card.benefit}</div>
                        </div>
                        <div className={`px-2 sm:px-3 py-1 rounded-full text-xs font-bold ${card.color} self-start sm:self-center`}>
                          SWEET TIER
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* ✅ Read More Button */}
                <div className="mt-6 sm:mt-8">
                  <Link to="/sweet-spot">
                    <button className="w-full bg-gradient-to-r from-blue-500 to-sky-500 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-xl hover:from-blue-600 hover:to-sky-600 transform hover:scale-105 transition-all duration-300 shadow-lg text-sm sm:text-base">
                      READ MORE
                      <span className="ml-2">→</span>
                    </button>
                  </Link>
                </div>

              </div>
            </div>

              {/* ✅ Left: Title */}
            <div className="flex-1 text-center lg:text-left">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-black text-gray-900 mb-4 sweet-title leading-tight">
                SWEET-SPOT TIER
              </div>
              <div className="text-base sm:text-lg md:text-xl text-gray-700 font-medium sweet-title max-w-2xl mx-auto lg:mx-0">
                The everyday go-to cards. Easy to get, low annual fees, and surprisingly high rewards.
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
