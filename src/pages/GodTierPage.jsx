import { useState } from 'react';
import { CreditCard, TrendingUp, Shield, Zap, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function GodTier() {
  const [selectedCard, setSelectedCard] = useState('amex-gold');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
      </div>

      {/* Sticky Header */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="text-2xl sm:text-3xl lg:text-5xl font-black bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                GOD TIER
              </div>
              <div className="px-2 py-1 sm:px-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs font-bold text-white">
                PREMIUM
              </div>

              <Link to="/" className="px-2 py-1 sm:px-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs font-bold text-white hover:scale-105 transition-transform">
                Back
              </Link>

            </div>
            <div className="hidden sm:flex items-center space-x-4 lg:space-x-6 text-white/80">
              <span className="text-sm">Elite Status</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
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
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                My Personal
                <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  God Tier Cards
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-white/70 leading-relaxed">
                After years of research and optimization, these are the absolute best credit cards that actually deliver insane value.
              </p>
            </div>

            {/* Personal Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                { icon: Shield, title: "Cards Analyzed", desc: "50+ credit cards researched" },
                { icon: Zap, title: "Annual Rewards", desc: "$3,200+ in cashback/points" },
                { icon: TrendingUp, title: "Optimization Level", desc: "Maximum efficiency achieved" },
                { icon: Award, title: "Sweet Spots Found", desc: "Category multipliers mastered" }
              ].map((feature, i) => (
                <div key={i} className="group p-4 sm:p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300">
                  <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400 mb-2 sm:mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-white mb-1 text-sm sm:text-base">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-white/60">{feature.desc}</p>
                </div>
              ))}
            </div>

    

            {/* Universal Pro Tips */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-6 sm:p-8 hover:bg-white/10 transition-all duration-500">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4 sm:mb-6 flex items-center">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-yellow-400" />
                Universal God Tier Strategies
              </h3>
              
              <div className="space-y-3 sm:space-y-4">
                {[
                  { tip: "Always chase sign-up bonuses first", value: "Easy $500-1000+", icon: "🎯" },
                  { tip: "Max category multipliers before flat rate", value: "4X-5X vs 2%", icon: "⚡" },
                  { tip: "Transfer partners beat cash for travel", value: "1.5-2¢ per point", icon: "✈️" },
                  { tip: "Stack store cards for specific retailers", value: "Additional 5-10%", icon: "🏪" },
                  { tip: "Never carry a balance, ever", value: "Interest kills rewards", icon: "🚫" },
                  { tip: "Set up autopay to avoid late fees", value: "Protects credit score", icon: "🔄" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-2 sm:p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group">
                    <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                      <div className="text-base sm:text-lg group-hover:scale-110 transition-transform flex-shrink-0">{item.icon}</div>
                      <div className="text-white/80 text-xs sm:text-sm truncate sm:text-clip">{item.tip}</div>
                    </div>
                    <div className="px-2 sm:px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-xs font-bold flex-shrink-0 ml-2">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Credit Card & SWOT */}
          <div className="space-y-6 sm:space-y-8 order-1 xl:order-2">
            
            {/* God Tier Cards Display */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl sm:rounded-3xl blur opacity-75 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-white/20 backdrop-blur-xl">
                <div className="space-y-4 sm:space-y-6">
                  {/* Card Selection */}
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {[
                      { id: 'amex-gold', name: 'Amex Gold', benefit: '4X Dining & Groceries' },
                      { id: 'chase-sapphire', name: 'Chase Sapphire', benefit: '3X Travel & Dining' },
                      { id: 'citi-double', name: 'Bilt MasterCard', benefit: '2% Everything' }
                    ].map((card) => (
                      <button
                        key={card.id}
                        onClick={() => setSelectedCard(card.id)}
                        className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all transform hover:scale-105 ${
                          selectedCard === card.id 
                            ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                        }`}
                      >
                        <span className="hidden sm:inline">{card.name}</span>
                        <span className="sm:hidden">{card.name.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>

                  {/* Dynamic Credit Card */}
                  <div className="relative h-40 sm:h-48 md:h-56 rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer transform hover:scale-105 hover:rotate-1 transition-all duration-700">
                    {selectedCard === 'amex-gold' && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 animate-gradient-x"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/30"></div>
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                          <div className="w-8 h-6 sm:w-12 sm:h-8 bg-white rounded-md flex items-center justify-center">
                            <div className="w-5 h-3 sm:w-6 sm:h-4 bg-yellow-400 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-white/90 text-sm sm:text-lg font-mono tracking-wider animate-pulse">
                              •••• •••• •••• 1001
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-white/70 text-xs uppercase tracking-wide">Gold Member</div>
                                <div className="text-white font-bold text-xs sm:text-base">4X GROCERIES & DINING</div>
                              </div>
                              <div className="text-white font-bold text-lg sm:text-2xl">AMEX</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {selectedCard === 'chase-sapphire' && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 animate-gradient-x"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/30"></div>
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                          <div className="w-8 h-6 sm:w-12 sm:h-8 bg-white rounded-md flex items-center justify-center">
                            <div className="w-5 h-3 sm:w-6 sm:h-4 bg-blue-600 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-white/90 text-sm sm:text-lg font-mono tracking-wider animate-pulse">
                              •••• •••• •••• 3721
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-white/70 text-xs uppercase tracking-wide">Sapphire Member</div>
                                <div className="text-white font-bold text-xs sm:text-base">3X TRAVEL & DINING</div>
                              </div>
                              <div className="text-white font-bold text-lg sm:text-2xl">CHASE</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {selectedCard === 'citi-double' && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-700 via-slate-800 to-black animate-gradient-x"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/30"></div>
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                          <div className="w-8 h-6 sm:w-12 sm:h-8 bg-white rounded-md flex items-center justify-center">
                            <div className="w-5 h-3 sm:w-6 sm:h-4 bg-red-600 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-white/90 text-sm sm:text-lg font-mono tracking-wider animate-pulse">
                              •••• •••• •••• 8829
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-white/70 text-xs uppercase tracking-wide">This card is actually insane!</div>
                                <div className="text-white font-bold text-xs sm:text-base">1% on Rent</div>
                              </div>
                              <div className="text-white font-bold text-lg sm:text-2xl">Bilt MasterCard</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    <div className="absolute top-4 sm:top-6 right-4 sm:right-6">
                      <div className="px-2 sm:px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-bold animate-bounce">
                        GOD TIER
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Benefits Breakdown */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-white/10 p-6 sm:p-8 hover:bg-white/10 transition-all duration-500">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 flex items-center">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 mr-3 text-purple-400" />
                Why These Are Actually God Tier
              </h3>
              
              <div className="grid grid-cols-1 gap-4 sm:gap-6">
                {[
                  { 
                    title: "🥇 Amex Gold", 
                    perks: ["4X on dining (I eat out A LOT)", "4X on groceries (weekly Whole Foods runs)", "$120 Uber Cash annually", "No foreign transaction fees"],
                    myValue: "$800+ annual value",
                    color: "from-yellow-500 to-amber-500"
                  },
                  { 
                    title: "💎 Chase Sapphire Preferred", 
                    perks: ["3X on dining & travel", "Transfer partners are INSANE", "1.25¢ per point through portal", "Trip protection actually works"],
                    myValue: "$600+ annual value",
                    color: "from-blue-500 to-indigo-500"
                  },
                  { 
                    title: "🔥 Bilt MasterCard", 
                    perks: ["1% on Rent(WTF!)", "No annual fee (obviously)", "5x on Lyft", "2X on travel, 3x on dining"],
                    myValue: "$400+ annual value",
                    color: "from-slate-500 to-gray-600"
                  }
                ].map((card, i) => (
                  <div key={i} className="space-y-3 sm:space-y-4 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 transform hover:scale-105">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                      <div className={`text-base sm:text-lg font-bold bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}>
                        {card.title}
                      </div>
                      <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm font-bold self-start sm:self-center">
                        {card.myValue}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {card.perks.map((perk, j) => (
                        <div key={j} className="text-white/70 text-xs sm:text-sm flex items-center">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.color} mr-3 animate-pulse flex-shrink-0`}></div>
                          {perk}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl sm:rounded-2xl border border-purple-500/30">
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-white mb-2">Total Annual Value</div>
                  <div className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                    $1,800+
                  </div>
                  <div className="text-white/60 text-xs sm:text-sm mt-2">Based on my actual spending patterns & lifestyle</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}