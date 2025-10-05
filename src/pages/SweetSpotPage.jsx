import { useState } from 'react';
import { CreditCard, TrendingUp, Shield, Zap, Award, Target } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SweetSpotTier() {
  const [selectedCard, setSelectedCard] = useState('chase-freedom');

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-sky-100 to-blue-200 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-sky-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
      </div>

      {/* Sticky Header */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-white/30 border-b border-blue-200/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="text-2xl sm:text-3xl lg:text-5xl font-black bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-600 bg-clip-text text-transparent">
                SWEET SPOT
              </div>
              <div className="px-2 py-1 sm:px-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full text-xs font-bold text-white">
                OPTIMIZED
              </div>

              <Link to="/" className="px-2 py-1 sm:px-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full text-xs font-bold text-white">
              Back
              </Link>
            </div>
            <div className="hidden sm:flex items-center space-x-4 lg:space-x-6 text-slate-700">
              <span className="text-sm">Smart Choice</span>
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
          
          {/* Left Column - Hero Content */}
          <div className="space-y-6 sm:space-y-8 order-2 xl:order-1">
            <div className="space-y-4 sm:space-y-6">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-800 leading-tight">
                The Perfect
                <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Sweet Spot Cards
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-slate-600 leading-relaxed">
                Solid rewards, manageable annual fees, and real value. These cards hit the perfect balance for smart spenders.
              </p>
            </div>

            {/* Personal Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                { icon: Target, title: "Sweet Spots Found", desc: "Perfect balance achieved" },
                { icon: Zap, title: "Annual Rewards", desc: "$1,800+ in value" },
                { icon: TrendingUp, title: "ROI Efficiency", desc: "High reward, low effort" },
                { icon: Award, title: "Versatility Score", desc: "Great for most lifestyles" }
              ].map((feature, i) => (
                <div key={i} className="group p-4 sm:p-6 rounded-2xl bg-white/60 backdrop-blur-sm border border-blue-200/50 hover:bg-white/80 transition-all duration-300 shadow-lg">
                  <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mb-2 sm:mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-slate-800 mb-1 text-sm sm:text-base">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600">{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Smart Sweet Spot Tips */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-blue-200/50 p-6 sm:p-8 hover:bg-white/80 transition-all duration-500 shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold text-slate-800 mb-4 sm:mb-6 flex items-center">
                <Target className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-blue-600" />
                Sweet Spot Optimization Tips
              </h3>
              
              <div className="space-y-3 sm:space-y-4">
                {[
                  { tip: "Focus on rotating categories", value: "5X quarterly bonus", icon: "🔄" },
                  { tip: "Pair with no-fee backup card", value: "Complete coverage", icon: "🤝" },
                  { tip: "Track bonus calendar religiously", value: "Never miss 5X", icon: "📅" },
                  { tip: "Annual fees under $200 max", value: "Keep costs reasonable", icon: "💰" },
                  { tip: "Use intro APR for big purchases", value: "0% for 12-21 months", icon: "⏰" },
                  { tip: "Build credit history steadily", value: "Long-term wealth building", icon: "📈" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-2 sm:p-3 rounded-xl bg-white/50 border border-blue-200/30 hover:border-blue-300/50 transition-all group">
                    <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                      <div className="text-base sm:text-lg group-hover:scale-110 transition-transform flex-shrink-0">{item.icon}</div>
                      <div className="text-slate-700 text-xs sm:text-sm truncate sm:text-clip">{item.tip}</div>
                    </div>
                    <div className="px-2 sm:px-3 py-1 bg-blue-500/20 text-blue-700 rounded-full text-xs font-bold flex-shrink-0 ml-2">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Credit Card & SWOT */}
          <div className="space-y-6 sm:space-y-8 order-1 xl:order-2">
            
            {/* Sweet Spot Cards Display */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl sm:rounded-3xl blur opacity-30 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-white/80 to-blue-50/80 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-blue-200/50 backdrop-blur-xl shadow-xl">
                <div className="space-y-4 sm:space-y-6">
                  {/* Card Selection */}
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {[
                      { id: 'chase-freedom', name: 'Chase Freedom Unlimited', benefit: '1.5X All Categories' },
                      { id: 'discover-it', name: 'Discover IT', benefit: '5X + Cashback Match' },
                      { id: 'amex-everyday', name: 'Amex Everyday', benefit: '2X Groceries' }
                    ].map((card) => (
                      <button
                        key={card.id}
                        onClick={() => setSelectedCard(card.id)}
                        className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all transform hover:scale-105 ${
                          selectedCard === card.id 
                            ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' 
                            : 'bg-blue-100/50 text-slate-700 hover:bg-blue-200/70'
                        }`}
                      >
                        <span className="hidden sm:inline">{card.name}</span>
                        <span className="sm:hidden">{card.name.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>

                  {/* Dynamic Credit Card */}
                  <div className="relative h-40 sm:h-48 md:h-56 rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer transform hover:scale-105 hover:rotate-1 transition-all duration-700">
                    {selectedCard === 'chase-freedom' && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 animate-gradient-x"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/20"></div>
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                          <div className="w-8 h-6 sm:w-12 sm:h-8 bg-white rounded-md flex items-center justify-center">
                            <div className="w-5 h-3 sm:w-6 sm:h-4 bg-blue-600 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-white/90 text-sm sm:text-lg font-mono tracking-wider animate-pulse">
                              •••• •••• •••• 4521
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-white/70 text-xs uppercase tracking-wide">Freedom Unlimited</div>
                                <div className="text-white font-bold text-xs sm:text-base">5X On Travel </div>
                              </div>
                              <div className="text-white font-bold text-lg sm:text-2xl">CHASE</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {selectedCard === 'discover-it' && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 animate-gradient-x"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/20"></div>
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                          <div className="w-8 h-6 sm:w-12 sm:h-8 bg-white rounded-md flex items-center justify-center">
                            <div className="w-5 h-3 sm:w-6 sm:h-4 bg-orange-500 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-white/90 text-sm sm:text-lg font-mono tracking-wider animate-pulse">
                              •••• •••• •••• 6789
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-white/70 text-xs uppercase tracking-wide">IT Member</div>
                                <div className="text-white font-bold text-xs sm:text-base">5X + CASHBACK MATCH</div>
                              </div>
                              <div className="text-white font-bold text-lg sm:text-2xl">DISCOVER</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {selectedCard === 'amex-everyday' && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 animate-gradient-x"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/20"></div>
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                          <div className="w-8 h-6 sm:w-12 sm:h-8 bg-white rounded-md flex items-center justify-center">
                            <div className="w-5 h-3 sm:w-6 sm:h-4 bg-green-600 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-white/90 text-sm sm:text-lg font-mono tracking-wider animate-pulse">
                              •••• •••• •••• 3456
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-white/70 text-xs uppercase tracking-wide">Everyday Member</div>
                                <div className="text-white font-bold text-xs sm:text-base">2X GROCERIES</div>
                              </div>
                              <div className="text-white font-bold text-lg sm:text-2xl">AMEX</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    <div className="absolute top-4 sm:top-6 right-4 sm:right-6">
                      <div className="px-2 sm:px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-bold animate-bounce">
                        SWEET SPOT
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Benefits Breakdown */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-blue-200/50 p-6 sm:p-8 hover:bg-white/80 transition-all duration-500 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 mb-4 sm:mb-6 flex items-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 mr-3 text-blue-600" />
                Why These Hit The Sweet Spot
              </h3>
              
              <div className="grid grid-cols-1 gap-4 sm:gap-6">
                {[
                  { 
                    title: "🔄 Chase Freedom Unlimited", 
                    perks: ["5X on travel", "1.5X on everything else", "No annual fee forever", "Great intro APR offers"],
                    myValue: "$500+ annual value",
                    color: "from-blue-600 to-indigo-600"
                  },
                  { 
                    title: "🧡 Discover IT Cash Back", 
                    perks: ["5X rotating + cashback match first year", "Mobile app is actually good", "No foreign transaction fees", "Customer service that doesn't suck"],
                    myValue: "$600+ annual value",
                    color: "from-orange-500 to-red-500"
                  },
                  { 
                    title: "🛒 Amex Everyday", 
                    perks: ["2X at groceries (no limit)", "1.2X on everything with 20+ monthly", "Transfer to partners", "No annual fee option"],
                    myValue: "$400+ annual value",
                    color: "from-green-600 to-teal-600"
                  }
                ].map((card, i) => (
                  <div key={i} className="space-y-3 sm:space-y-4 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/50 border border-blue-200/30 hover:border-blue-300/50 transition-all duration-300 transform hover:scale-105">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                      <div className={`text-base sm:text-lg font-bold bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}>
                        {card.title}
                      </div>
                      <div className="px-3 py-1 bg-emerald-500/20 text-emerald-700 rounded-full text-sm font-bold self-start sm:self-center">
                        {card.myValue}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {card.perks.map((perk, j) => (
                        <div key={j} className="text-slate-600 text-xs sm:text-sm flex items-center">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.color} mr-3 animate-pulse flex-shrink-0`}></div>
                          {perk}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl sm:rounded-2xl border border-blue-400/30">
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-slate-800 mb-2">Total Annual Value</div>
                  <div className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                    $1,500+
                  </div>
                  <div className="text-slate-600 text-xs sm:text-sm mt-2">Perfect balance of rewards & simplicity</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}