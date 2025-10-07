import { useEffect, useState } from 'react';
import { Heart, Mail, AlertCircle } from 'lucide-react';

export default function ExclusiveTier() {
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    if (window.gtag) {
      window.gtag('event', 'exclusive_page_view', {
        event_category: 'engagement',
        event_label: 'bibeex_exclusive_tier_page'
      });
    }

    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('k');

    if (token) {
      localStorage.setItem('bibeex_k', token);
    } else {
      const storedToken = localStorage.getItem('bibeex_k');
      if (!storedToken) {
        setShowNotice(true);
      }
    }
  }, []);

  const vipPhotos = [
    '/BiBeeX site landing page copy.png',
    '/BiBeeX site landing page.png',
    '/TomybeeX the live show .png',
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-b from-[#0D0D0D] to-[#1a0a0f] text-white">
        {showNotice && (
          <div className="bg-[#FF4F86]/20 border-b border-[#FF4F86] py-3 px-4 text-center">
            <AlertCircle className="inline w-4 h-4 mr-2" />
            <span className="text-sm">
              This page is for exclusive members only. If you have a valid link, please use it to access this content.
            </span>
            <button
              onClick={() => setShowNotice(false)}
              className="ml-4 text-xs underline hover:no-underline"
            >
              Dismiss
            </button>
          </div>
        )}

        <header className="border-b border-[#FF4F86]/20 py-6">
          <div className="container mx-auto px-4">
            <img
              src="/BiBeeX title 2.png"
              alt="BiBeeX Logo"
              className="h-12 md:h-16 mx-auto"
              style={{ filter: 'drop-shadow(0 0 10px rgba(255, 79, 134, 0.3))' }}
            />
          </div>
        </header>

        <section className="py-12 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-[#FF4F86] to-[#D9A63A] bg-clip-text text-transparent" style={{ fontFamily: 'Georgia, serif' }}>
                Exclusive GF Tier — Welcome to the Hive 💋
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                Your private collection of VIP content, available exclusively for you
              </p>
            </div>

            <div className="bg-[#FF4F86]/10 border-2 border-[#FF4F86] rounded-2xl p-6 mb-12 text-center">
              <p className="text-lg font-semibold text-[#FF4F86]">
                🔒 Personal access — do not share this link
              </p>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-[#FF4F86] text-center">
                VIP Photo & Video Gallery
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                {vipPhotos.map((photo, index) => (
                  <div
                    key={index}
                    className="relative rounded-2xl overflow-hidden border-2 border-[#FF4F86]/40 hover:border-[#FF4F86] transition-all duration-300 group"
                  >
                    <img
                      src={photo}
                      alt={`VIP Content ${index + 1}`}
                      loading="lazy"
                      className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <p className="text-white font-semibold">Exclusive Set {index + 1}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-center text-gray-400 mt-8 text-sm">
                More exclusive content added regularly
              </p>
            </div>

            <div className="bg-[#0D0D0D]/80 backdrop-blur-sm border-2 border-[#D9A63A] rounded-3xl p-8 md:p-12 text-center">
              <Heart className="w-16 h-16 text-[#D9A63A] mx-auto mb-6 fill-[#D9A63A]" />
              <h2 className="text-3xl font-bold mb-4 text-[#D9A63A]">
                Content on Demand
              </h2>
              <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
                Request custom themes, outfits, or specific content created just for you
              </p>
              <a
                href="mailto:vip@bibeex.me?subject=Custom Content Request"
                className="inline-flex items-center space-x-2 bg-[#D9A63A] text-[#111111] px-8 py-4 rounded-full font-bold text-lg hover:bg-white transition-all duration-300"
              >
                <Mail className="w-6 h-6" />
                <span>Request Custom Content</span>
              </a>
              <p className="text-sm text-gray-400 mt-4">
                Exclusive members receive priority responses
              </p>
            </div>
          </div>
        </section>

        <footer className="border-t border-[#FF4F86]/20 py-8 text-center text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} BiBeeX.me - Exclusive GF Tier</p>
          <p className="mt-2">This content is for personal use only</p>
        </footer>
      </div>
    </>
  );
}
