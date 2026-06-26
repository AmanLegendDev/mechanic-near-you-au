import React from 'react';

// ============================================================================
// CONSTANTS & CONFIGURATION (Easily editable for future updates)
// ============================================================================
const GOOGLE_RATING = 4.7;
const TOTAL_REVIEWS = 18;

const GOOGLE_MAPS_URL_PRIMARY = "https://maps.app.goo.gl/J9QGpnptqpSEjL3Y6?g_st=iw";
const GOOGLE_MAPS_URL_SECONDARY = "https://maps.app.goo.gl/CtCH2w3dUn9kQs4f6?g_st=iw";

interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  dateRelative: string;
}

const FEATUREED_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Rahul Radhakrishnan',
    rating: 5,
    text: '"Ankit was very helpful with fixing our side mirror very quickly. He was responsive, professional and reasonably priced. Highly recommended."',
    dateRelative: '1 week ago',
  },
  {
    id: 'rev-2',
    author: 'Anshaj Dhingra',
    rating: 5,
    text: '"Excellent and honest service. Very knowledgeable with hybrid vehicles and explained everything clearly. Great experience."',
    dateRelative: '3 weeks ago',
  },
  {
    id: 'rev-3',
    author: 'Kashif Ch.',
    rating: 5,
    text: '"Very professional and reliable mechanic. Honest pricing, quality workmanship and excellent communication throughout."',
    dateRelative: '1 month ago',
  },
];

const TRUST_BADGES = [
  'Google Verified Business',
  'Licensed Mobile Mechanic',
  'Melbourne Coverage',
  'Fast Response',
  'Transparent Pricing',
];

// ============================================================================
// SUB-COMPONENTS (Internal Server Components for clean architecture)
// ============================================================================

function StarIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg 
      className={className} 
      aria-hidden="true" 
      xmlns="http://www.w3.org/2000/svg" 
      fill="currentColor" 
      viewBox="0 0 22 20"
    >
      <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
    </svg>
  );
}

function GoogleLogo() {
  return (
    <svg aria-hidden="true" className="w-5 h-5" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function VerificationBadge() {
  return (
    <div className="flex items-center space-x-1 text-emerald-400 text-xs font-medium" aria-label="Verified Google Review">
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.267 3.455a.75.75 0 00-.708-.523.75.75 0 00-.51.213l-3.5 3.5a.75.75 0 000 1.06l3.5 3.5a.75.75 0 001.218-.53V8.75h4.25a3.75 3.75 0 013.75 3.75v1.25a.75.75 0 001.5 0v-1.25A5.25 5.25 0 0011 7.25H6.267v-3.8z" />
        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" />
      </svg>
      <span>Verified</span>
    </div>
  );
}

// ============================================================================
// MAIN COMPONENT (100% Server Component, CLS Safe)
// ============================================================================
export default function GoogleReviewsSection() {
  return (
    <section 
      className="w-full bg-black text-white py-16 md:py-24 border-t border-b border-slate-900 font-sans"
      aria-labelledby="reviews-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION: Rating Overview & Title */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-16">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 text-amber-400 mb-4" aria-label={`Rated ${GOOGLE_RATING} stars out of 5`}>
              <div className="flex space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-5 h-5 text-amber-400 fill-current" />
                ))}
              </div>
              <span className="text-white font-semibold text-sm ml-2">
                {GOOGLE_RATING} Rating Overview
              </span>
            </div>
            
            <h2 
              id="reviews-heading" 
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4"
            >
              Trusted By Melbourne Drivers
            </h2>
            
            <p className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
              See why customers across Melbourne trust Mechanic Near You for honest, reliable and professional mobile mechanic services.
            </p>
          </div>

          {/* Aggregated Score Badge */}
          <div className="flex items-center space-x-4 bg-[#111827] border border-slate-800 p-4 rounded-lg self-start lg:self-auto shadow-sm">
            <GoogleLogo />
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-xl font-bold text-white">{GOOGLE_RATING}</span>
                <span className="text-slate-500 text-sm">/ 5</span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Based on {TOTAL_REVIEWS} Google Reviews
              </p>
            </div>
          </div>
        </div>

        {/* TRUST BADGES STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-12 md:mb-16">
          {TRUST_BADGES.map((badge, idx) => (
            <div 
              key={idx} 
              className="flex items-center justify-center space-x-2 bg-[#111827]/50 border border-slate-900 px-4 py-3 rounded-md text-center"
            >
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0"></span>
              <span className="text-xs sm:text-sm text-slate-300 font-medium tracking-wide">
                {badge}
              </span>
            </div>
          ))}
        </div>

        {/* REVIEWS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 md:mb-16">
          {FEATUREED_REVIEWS.map((review) => (
            <article 
              key={review.id}
              className="flex flex-col justify-between bg-[#111827] border border-slate-800 p-6 lg:p-8 rounded-lg transition-all duration-300 hover:border-blue-600/40"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex space-x-1 text-amber-400" aria-label="5 star rating">
                    {[...Array(review.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <GoogleLogo />
                </div>

                <p className="text-slate-200 text-sm sm:text-base leading-relaxed italic mb-6">
                  {review.text}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-800/60 mt-auto">
                <div>
                  <h3 className="text-white font-semibold text-sm sm:text-base tracking-wide">
                    {review.author}
                  </h3>
                  <span className="text-xs text-slate-500 block mt-0.5">
                    {review.dateRelative}
                  </span>
                </div>
                <VerificationBadge />
              </div>
            </article>
          ))}
        </div>

        {/* CALL TO ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
          <a
            href={GOOGLE_MAPS_URL_PRIMARY}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center bg-blue-600 text-white font-semibold px-6 py-3.5 rounded text-sm sm:text-base tracking-wide transition-all duration-300 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0A0F18]"
          >
            View All Google Reviews
          </a>
          <a
            href={GOOGLE_MAPS_URL_SECONDARY}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center bg-transparent text-slate-300 font-semibold px-6 py-3.5 rounded text-sm sm:text-base tracking-wide border border-slate-800 transition-all duration-300 hover:text-white hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-700 focus:ring-offset-2 focus:ring-offset-[#0A0F18]"
          >
            Eynesbury Google Profile
          </a>
        </div>

        {/* BOTTOM TRUST STRIP */}
        <div className="border-t border-slate-900 pt-8 text-center">
          <p className="text-xs sm:text-sm text-slate-500 font-medium tracking-wider uppercase">
            Real Reviews. Real Customers. Trusted Across Melbourne.
          </p>
        </div>

      </div>
    </section>
  );
}