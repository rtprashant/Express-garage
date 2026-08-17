import React from "react";
import { Star, CheckCircle, Quote, ArrowUpRight } from "lucide-react";
import { GOOGLE_REVIEWS_DATA } from "@/data/reviewsData";
import { GARAGE_INFO } from "@/data/servicesData";

export default function ReviewsSection() {
  const { overallRating, totalReviews, ratingDistribution, featuredReviews } =
    GOOGLE_REVIEWS_DATA;

  return (
    <section id="reviews" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#07090c] relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>Verified Customer Feedback</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Trusted by Car Owners <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-500">
              in Ghaziabad.
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Real experiences from car owners who rely on Express Garage for their periodic servicing, diagnostics, and repairs.
          </p>
        </div>

        {/* Google Reviews Summary Card + Featured Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Overall Google Rating Summary */}
          <div className="lg:col-span-4 p-7 rounded-3xl bg-[#0f131c] border border-slate-800 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center font-black text-slate-900 text-xl shadow">
                G
              </div>
              <div>
                <h3 className="font-extrabold text-base text-white">
                  Google Reviews
                </h3>
                <span className="text-xs text-slate-400">Verified Business Profile</span>
              </div>
            </div>

            {/* Big Rating Display */}
            <div className="flex items-baseline gap-3 pb-4 border-b border-slate-800">
              <span className="text-5xl font-black text-white">{overallRating}</span>
              <div>
                <div className="flex items-center text-amber-400 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-slate-400 font-medium">
                  Based on <strong>{totalReviews}</strong> customer reviews
                </span>
              </div>
            </div>

            {/* Star Distribution Bars */}
            <div className="space-y-2 text-xs">
              {ratingDistribution.map((row) => (
                <div key={row.stars} className="flex items-center gap-2">
                  <span className="w-3 text-slate-400 font-medium">{row.stars}★</span>
                  <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full"
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-slate-500">{row.percentage}%</span>
                </div>
              ))}
            </div>

            {/* Google Reviews CTA */}
            <div className="pt-2">
              <a
                href={GARAGE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <span>View Google Reviews</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Featured Real Customer Feedback */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featuredReviews.map((rev) => (
              <div
                key={rev.id}
                className="p-6 rounded-2xl bg-[#0f131c] border border-slate-800/90 shadow-lg flex flex-col justify-between hover:border-slate-700 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full bg-gradient-to-tr ${rev.avatarColor} flex items-center justify-center text-white font-bold text-sm shadow`}
                      >
                        {rev.authorInitial}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-white flex items-center gap-1.5">
                          <span>{rev.authorName}</span>
                          <CheckCircle className="w-3.5 h-3.5 text-blue-400" />
                        </h4>
                        <span className="text-[11px] text-slate-400 block">
                          {rev.relativeTime}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 italic leading-relaxed">
                    “{rev.text}”
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="text-slate-400">Service: {rev.serviceUsed}</span>
                  <span className="text-emerald-400 font-semibold">✓ Verified Customer</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
