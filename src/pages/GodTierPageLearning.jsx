import { useState } from "react";
import {CreditCard, TrendingUp, Shield, Zap, Award} from "lucide-react";

export default function GodTierPageLearning() {
    return (
        <div className={"min-h-screen bg-gradient-to-br from from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden"}>
           {/* Animated background elements */}
         <div className="absolute inset-0 opacity-30">
            <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"> </div>
            <div className="absolute top-40 right-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"> </div>
            <div className="absolute bottom-20 left-40 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"> </div>
         </div>

         <div className="sticky top-0 z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">
            <div className= "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 sm:space-x-4">
                        <div className="text-2xl sm:text-3xl lg:text-5xl font-black bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent">
                            GOD TIER
                        </div>
                        <div className="px-2 py-1 sm:px-3  bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs font-bold text-white">
                            PREMIUM
                        </div>

                    </div>

                    <div className="hidden sm:flex items-center space-x-4 lg:space-x-6 text-white/80">
                        <span className="text-sm"> Elite Status</span>
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                </div>

            </div>
         </div>

         <div className ="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-start">
                <div className="space-y-6 sm:space-y-8 order-2 sm:order-1">
                    <div className="space-y-4 sm:space-y-6">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                        My Personal
                        <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        God Tier Cards
                        </span>   
                        </h1>

                        <p className ="text-base sm:text-lg lg:text-xl text-white/70 leading-relaxed"> 
                             After years of research and optimization, these are the absolute best credit cards that actually deliver insane value.
                        </p>
                    </div>
                </div>
            </div>

         </div>

         
        </div>

    
        

    );
}