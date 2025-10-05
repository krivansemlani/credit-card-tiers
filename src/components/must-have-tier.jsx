import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export default function BasicTier() {
  useEffect(() => {
    // ✅ Animate title
    gsap.fromTo(
      ".basic-title",
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".basic-title",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // ✅ Animate cards
    gsap.fromTo(
      ".card-item",
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power1.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".card-item",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* 🌟 Background */}
      <div
        className="bg-gradient-to-br from-yellow-50 via-amber-100 to-yellow-200 absolute inset-0 z-10"
        style={{
          clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
        }}
      />

      {/* 🌟 Content */}
      <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-16 py-8 md:py-16">
        <div className="max-w-7xl mx-auto">
          {/* ✅ Mobile stacked / Desktop side by side */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8 lg:gap-12">
            
            {/* ✅ Left Side – Title */}
            <div className="flex-1 text-center lg:text-left">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-8xl font-black text-gray-900 mb-4 basic-title leading-tight">
                BASIC MUST-HAVE TIER
              </div>
              <div className="text-base sm:text-lg md:text-xl text-gray-700 font-medium basic-title max-w-2xl mx-auto lg:mx-0">
                The foundation cards everyone should start with — easy approvals, no annual fees, and solid rewards.
              </div>
            </div>

            {/* ✅ Right Side – Card List */}
            <div className="flex-1 lg:max-w-lg">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 border border-white/50 shadow-lg">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center lg:text-left">
                  My Top Picks
                </h3>

                <div className="space-y-3 sm:space-y-4">
                  {[
                    {
                      name: "Amazon Prime Chase",
                      benefit: "5% back on Amazon purchases + $200 gift card signup",
                      color: "bg-blue-100 text-blue-800",
                    },
                    {
                      name: "Chime Credit Builder",
                      benefit: "No annual fee, no interest, no credit check",
                      color: "bg-green-100 text-green-800",
                    },
                    {
                      name: "Alliant Cashback Visa Signature",
                      benefit: "2.5% cashback on everything (up to $10k/mo)",
                      color: "bg-purple-100 text-purple-800",
                    },
                  ].map((card, i) => (
                    <div
                      key={i}
                      className="card-item flex flex-col sm:flex-row sm:justify-between sm:items-center p-3 sm:p-4 bg-white/50 rounded-xl border border-white/30 hover:bg-white/70 transition-all duration-300 gap-2 sm:gap-0"
                    >
                      <div className="flex-1">
                        <div className="font-bold text-gray-900 text-sm sm:text-base">
                          {card.name}
                        </div>
                        <div className="text-xs sm:text-sm text-gray-600">
                          {card.benefit}
                        </div>
                      </div>
                      <div
                        className={`px-2 sm:px-3 py-1 rounded-full text-xs font-bold ${card.color} self-start sm:self-center`}
                      >
                        BASIC
                      </div>
                    </div>
                  ))}
                </div>

                {/* ✅ CTA BUTTON */}
                <div className="mt-6 sm:mt-8">
                  <Link to="/must-have">
                    <button className="w-full bg-gradient-to-r from-amber-400 to-yellow-400 text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-xl hover:from-amber-500 hover:to-yellow-500 transform hover:scale-105 transition-all duration-300 shadow-lg text-sm sm:text-base">
                      READ MORE
                      <span className="ml-2">→</span>
                    </button>
                  </Link>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
