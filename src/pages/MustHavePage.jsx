import { useState } from 'react';
import { CreditCard, TrendingUp, Shield, Zap, Award, Eye, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UnderratedMustHave() {
  const [selectedCard, setSelectedCard] = useState('amazon-prime');

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-100 to-yellow-200 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-25">
        <div className="absolute top-20 left-20 w-72 h-72 bg-amber-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-orange-400 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
      </div>

      {/* Sticky Header */}
      <div className="sticky top-0 z-50 backdrop-blur-xl bg-white/40 border-b border-amber-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="text-2xl sm:text-3xl lg:text-5xl font-black bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600 bg-clip-text text-transparent">
                UNDERRATED
              </div>
              <div className="px-2 py-1 sm:px-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-xs font-bold text-white">
                HIDDEN GEMS
              </div>

               <Link to="/" className="px-2 py-1 sm:px-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-xs font-bold text-white">
                Back
              </Link>

            </div>
            <div className="hidden sm:flex items-center space-x-4 lg:space-x-6 text-amber-800">
              <span className="text-sm">Must Have</span>
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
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
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-amber-900 leading-tight">
                Hidden Gem
                <span className="block bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Must Have Cards
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl text-amber-800 leading-relaxed">
                The overlooked champions that nobody talks about but absolutely should be in your wallet. These are the sleepers.
              </p>
            </div>

            {/* Personal Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {[
                { icon: Eye, title: "Hidden Benefits", desc: "Features others miss" },
                { icon: Star, title: "Underdog Value", desc: "$1,200+ in rewards" },
                { icon: Shield, title: "Sleeper Perks", desc: "Unexpected protections" },
                { icon: Award, title: "Niche Mastery", desc: "Dominate specific categories" }
              ].map((feature, i) => (
                <div key={i} className="group p-4 sm:p-6 rounded-2xl bg-white/70 backdrop-blur-sm border border-amber-200/60 hover:bg-white/90 transition-all duration-300 shadow-lg">
                  <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600 mb-2 sm:mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="font-bold text-amber-900 mb-1 text-sm sm:text-base">{feature.title}</h3>
                  <p className="text-xs sm:text-sm text-amber-700">{feature.desc}</p>
                </div>
              ))}
            </div>

            {/* Hidden Gem Strategies */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-amber-200/60 p-6 sm:p-8 hover:bg-white/90 transition-all duration-500 shadow-lg">
              <h3 className="text-lg sm:text-xl font-bold text-amber-900 mb-4 sm:mb-6 flex items-center">
                <Eye className="w-4 h-4 sm:w-5 sm:h-5 mr-3 text-amber-600" />
                Underrated Card Secrets
              </h3>
              
              <div className="space-y-3 sm:space-y-4">
                {[
                  { tip: "Look beyond the big banks", value: "Credit unions rock", icon: "🏦" },
                  { tip: "Check for cell phone protection", value: "$600+ coverage", icon: "📱" },
                  { tip: "Small bank = better service", value: "Actual humans", icon: "🤝" },
                  { tip: "Regional cards have local perks", value: "Stadium discounts", icon: "🏟️" },
                  { tip: "Business cards for personal use", value: "Higher limits", icon: "💼" },
                  { tip: "Store cards beyond the store", value: "Everywhere Mastercard", icon: "🏪" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-2 sm:p-3 rounded-xl bg-white/60 border border-amber-200/40 hover:border-amber-300/60 transition-all group">
                    <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                      <div className="text-base sm:text-lg group-hover:scale-110 transition-transform flex-shrink-0">{item.icon}</div>
                      <div className="text-amber-800 text-xs sm:text-sm truncate sm:text-clip">{item.tip}</div>
                    </div>
                    <div className="px-2 sm:px-3 py-1 bg-amber-500/20 text-amber-800 rounded-full text-xs font-bold flex-shrink-0 ml-2">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Credit Card & Benefits */}
          <div className="space-y-6 sm:space-y-8 order-1 xl:order-2">
            
            {/* Hidden Gem Cards Display */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl sm:rounded-3xl blur opacity-30 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-white/90 to-amber-50/90 p-6 sm:p-8 rounded-2xl sm:rounded-3xl border border-amber-200/60 backdrop-blur-xl shadow-xl">
                <div className="space-y-4 sm:space-y-6">
                  {/* Card Selection */}
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {[
                      { id: 'amazon-prime', name: 'Amazon Prime Chase', benefit: '5X on Amazon' },
                      { id: 'chime', name: 'Chime Credit Builder', benefit: 'Build credit easily' },
                      { id: 'alliant-cashback', name: 'Alliant Cashback Visa', benefit: '2.5% Everything' }
                    ].map((card) => (
                      <button
                        key={card.id}
                        onClick={() => setSelectedCard(card.id)}
                        className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all transform hover:scale-105 ${
                          selectedCard === card.id 
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg' 
                            : 'bg-amber-100/60 text-amber-800 hover:bg-amber-200/80'
                        }`}
                      >
                        <span className="hidden sm:inline">{card.name}</span>
                        <span className="sm:hidden">{card.name.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>

                  {/* Dynamic Credit Card */}
                  <div className="relative h-40 sm:h-48 md:h-56 rounded-xl sm:rounded-2xl overflow-hidden group cursor-pointer transform hover:scale-105 hover:rotate-1 transition-all duration-700">
                    
                    {/* Amazon Prime Chase */}
                    {selectedCard === 'amazon-prime' && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500 via-yellow-600 to-orange-600 animate-gradient-x"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/20"></div>
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                          <div className="w-8 h-6 sm:w-12 sm:h-8 bg-white rounded-md flex items-center justify-center">
                            <div className="w-5 h-3 sm:w-6 sm:h-4 bg-yellow-500 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-white/90 text-sm sm:text-lg font-mono tracking-wider animate-pulse">
                              •••• •••• •••• 2025
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-white/70 text-xs uppercase tracking-wide">Amazon Prime</div>
                                <div className="text-white font-bold text-xs sm:text-base">5X AMAZON • $200 BONUS</div>
                              </div>
                              <div className="text-white font-bold text-lg sm:text-2xl">CHASE</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Chime Credit Builder */}
                    {selectedCard === 'chime' && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-green-400 via-green-500 to-emerald-600 animate-gradient-x"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/20"></div>
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                          <div className="w-8 h-6 sm:w-12 sm:h-8 bg-white rounded-md flex items-center justify-center">
                            <div className="w-5 h-3 sm:w-6 sm:h-4 bg-green-500 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-white/90 text-sm sm:text-lg font-mono tracking-wider animate-pulse">
                              •••• •••• •••• 4312
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-white/70 text-xs uppercase tracking-wide">Credit Builder</div>
                                <div className="text-white font-bold text-xs sm:text-base">NO FEES • BUILDS CREDIT</div>
                              </div>
                              <div className="text-white font-bold text-lg sm:text-2xl">CHIME</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Alliant Cashback Visa */}
                    {selectedCard === 'alliant-cashback' && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 animate-gradient-x"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-black/20"></div>
                        <div className="absolute top-4 sm:top-6 left-4 sm:left-6">
                          <div className="w-8 h-6 sm:w-12 sm:h-8 bg-white rounded-md flex items-center justify-center">
                            <div className="w-5 h-3 sm:w-6 sm:h-4 bg-blue-500 rounded-sm"></div>
                          </div>
                        </div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <div className="space-y-2 sm:space-y-3">
                            <div className="text-white/90 text-sm sm:text-lg font-mono tracking-wider animate-pulse">
                              •••• •••• •••• 8877
                            </div>
                            <div className="flex justify-between items-end">
                              <div>
                                <div className="text-white/70 text-xs uppercase tracking-wide">Cashback Visa</div>
                                <div className="text-white font-bold text-xs sm:text-base">2.5% EVERYTHING</div>
                              </div>
                              <div className="text-white font-bold text-lg sm:text-2xl">ALLIANT</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {/* Tag */}
                    <div className="absolute top-4 sm:top-6 right-4 sm:right-6">
                      <div className="px-2 sm:px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-bold animate-bounce">
                        HIDDEN GEM
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hidden Benefits Breakdown */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl sm:rounded-3xl border border-amber-200/60 p-6 sm:p-8 hover:bg-white/90 transition-all duration-500 shadow-lg">
              <h3 className="text-xl sm:text-2xl font-bold text-amber-900 mb-4 sm:mb-6 flex items-center">
                <Star className="w-5 h-5 sm:w-6 sm:h-6 mr-3 text-amber-600" />
                Why Nobody Talks About These
              </h3>
              
              <div className="grid grid-cols-1 gap-4 sm:gap-6">
                {[
                  { 
                    title: "📦 Amazon Prime Chase", 
                    perks: ["Instant $200 gift card when approved", "5X on Amazon purchases (Prime required)", "2% on dining, gas & drugstores", "Perfect for heavy Amazon shoppers"],
                    myValue: "$700+ annual value",
                    color: "from-yellow-500 to-orange-500"
                  },
                  { 
                    title: "💳 Chime Credit Builder", 
                    perks: ["No annual fee, no interest, no credit check", "Builds credit score with on-time payments", "Reports to all 3 credit bureaus", "No hard pull to apply"],
                    myValue: "Credit score boost priceless",
                    color: "from-green-500 to-emerald-600"
                  },
                  { 
                    title: "🏦 Alliant Cashback Visa Signature", 
                    perks: ["2.5% cashback on everything up to $10k/mo", "1.5% after that (still great)", "Must open Alliant Checking + keep $1k balance", "Credit union with real customer service"],
                    myValue: "$800+ annual value",
                    color: "from-blue-500 to-indigo-700"
                  }
                ].map((card, i) => (
                  <div key={i} className="space-y-3 sm:space-y-4 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-white/60 border border-amber-200/40 hover:border-amber-300/60 transition-all duration-300 transform hover:scale-105">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                      <div className={`text-base sm:text-lg font-bold bg-gradient-to-r ${card.color} bg-clip-text text-transparent`}>
                        {card.title}
                      </div>
                      <div className="px-3 py-1 bg-amber-500/20 text-amber-800 rounded-full text-sm font-bold self-start sm:self-center">
                        {card.myValue}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {card.perks.map((perk, j) => (
                        <div key={j} className="text-amber-700 text-xs sm:text-sm flex items-center">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.color} mr-3 animate-pulse flex-shrink-0`}></div>
                          {perk}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 sm:mt-8 p-4 sm:p-6 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-xl sm:rounded-2xl border border-amber-400/40">
                <div className="text-center">
                  <div className="text-lg sm:text-2xl font-bold text-amber-900 mb-2">Total Hidden Value</div>
                  <div className="text-2xl sm:text-4xl font-black bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                    $1,350+
                  </div>
                  <div className="text-amber-700 text-xs sm:text-sm mt-2">Value others completely miss</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
