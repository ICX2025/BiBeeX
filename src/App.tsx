import { Heart, Lock, ChevronDown, Sparkles, X } from 'lucide-react';
import { useState, useEffect } from 'react';

// Declare Tawk_API and gtag types
declare global {
  interface Window {
    Tawk_API?: {
      onLoad?: () => void;
      maximize?: () => void;
      setAttributes?: (attrs: Record<string, string>, callback: () => void) => void;
    };
    gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  }
}

function App() {
  const [currentYear] = useState(new Date().getFullYear());
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showAgeVerification, setShowAgeVerification] = useState(false);
  const [ageCheckboxChecked, setAgeCheckboxChecked] = useState(false);
  const [showEmailGate, setShowEmailGate] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showTermsPopup, setShowTermsPopup] = useState(false);

  useEffect(() => {
    const isVerified = localStorage.getItem('ageConfirmed');
    const hasEmail = localStorage.getItem('bibeexEmail');

    if (!isVerified) {
      setShowAgeVerification(true);
    } else if (!hasEmail) {
      setShowEmailGate(true);
    }

    // Capture UTM params on load
    const urlParams = new URLSearchParams(window.location.search);
    const utmParams: Record<string, string> = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach(param => {
      const value = urlParams.get(param);
      if (value) utmParams[param] = value;
    });
    if (Object.keys(utmParams).length > 0) {
      localStorage.setItem('utmParams', JSON.stringify(utmParams));
    }
  }, []);

  const handleAgeConfirm = () => {
    if (!ageCheckboxChecked) return;

    localStorage.setItem('ageConfirmed', 'true');
    setShowAgeVerification(false);

    // Fire GA4 event
    if (window.gtag) {
      window.gtag('event', 'age_confirmed', {
        event_category: 'engagement',
        event_label: 'bibeex_age_gate'
      });
    }

    // Show email gate if no email stored
    const hasEmail = localStorage.getItem('bibeexEmail');
    if (!hasEmail) {
      setShowEmailGate(true);
    }
  };

  const handleLeave = () => {
    window.location.href = 'https://www.google.com';
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || isSubmitting) return;

    setIsSubmitting(true);

    try {
      // Get UTM params from localStorage
      const utmParamsStr = localStorage.getItem('utmParams');
      const utmParams = utmParamsStr ? JSON.parse(utmParamsStr) : null;

      // Submit to API
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          name: name || null,
          email: email.toLowerCase().trim(),
          source: 'bibeex-chat',
          utm_params: utmParams,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit email');
      }

      // Store email and name locally
      localStorage.setItem('bibeexEmail', email);
      if (name) {
        localStorage.setItem('bibeexName', name);
      }

      // Fire GA4 event
      if (window.gtag) {
        window.gtag('event', 'lead_email_submitted', {
          event_category: 'conversion',
          event_label: 'bibeex_chat_gate'
        });
      }

      // Hide email gate
      setShowEmailGate(false);

      // Open Tawk.to chat after a brief delay to ensure it's loaded
      setTimeout(() => {
        if (window.Tawk_API) {
          // Set user attributes
          if (window.Tawk_API.setAttributes) {
            window.Tawk_API.setAttributes({
              email: email,
              name: name || 'Guest',
            }, () => {});
          }

          // Maximize chat
          if (window.Tawk_API.maximize) {
            window.Tawk_API.maximize();
          }

          // Fire GA4 event
          if (window.gtag) {
            window.gtag('event', 'chat_opened', {
              event_category: 'engagement',
              event_label: 'bibeex_tawk_chat'
            });
          }
        }
      }, 500);
    } catch (error) {
      console.error('Error submitting email:', error);
      alert('There was an error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };


  const faqs = [
    {
      question: "What do I get when I tip?",
      answer: "You unlock exclusive AI-generated sets & VIP moments available nowhere else."
    },
    {
      question: "Is it safe to pay?",
      answer: "Yes. NowPayments is secure, encrypted, and supports multiple crypto currencies."
    },
    {
      question: "How quickly do I get access?",
      answer: "Access is granted within minutes after your payment is confirmed."
    },
    {
      question: "What currencies do you accept?",
      answer: "We accept USDT (TRC20), ETH, BTC, BNB, and other major cryptocurrencies."
    },
    {
      question: "Is this real content?",
      answer: "All content is AI-generated, premium quality, and exclusive to BiBeeX supporters."
    },
    {
      question: "Can I stay anonymous?",
      answer: "Yes. Crypto payments ensure complete privacy and discretion."
    }
  ];

  return (
    <>
      {showAgeVerification && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md animate-fade-in overflow-y-auto">
          <div className="relative max-w-lg w-full mx-4 my-8 bg-[#0D0D0D] border-2 border-[#FF4F86] rounded-3xl p-8 md:p-12 box-glow animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="text-center space-y-6">
              <div className="text-6xl mb-4">🔞</div>

              <h2 className="text-3xl md:text-4xl font-black neon-glow text-[#FF4F86]">
                Age Verification Required
              </h2>

              <p className="text-base md:text-lg leading-relaxed text-gray-300">
                This website contains artistic, suggestive, and mature-themed visuals intended for adults only (18+). Please confirm your age before continuing.
              </p>

              <div className="flex items-start space-x-3 pt-4 text-left">
                <input
                  type="checkbox"
                  id="ageCheckbox"
                  checked={ageCheckboxChecked}
                  onChange={(e) => setAgeCheckboxChecked(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#f8b4d9] cursor-pointer"
                />
                <label htmlFor="ageCheckbox" className="text-gray-300 cursor-pointer flex-1">
                  I confirm that I am 18 or older.
                </label>
              </div>

              <button
                onClick={handleAgeConfirm}
                disabled={!ageCheckboxChecked}
                className="w-full px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: ageCheckboxChecked ? '#f8b4d9' : '#666666',
                  color: 'white'
                }}
                onMouseEnter={(e) => {
                  if (ageCheckboxChecked) {
                    e.currentTarget.style.backgroundColor = '#f09fc9';
                  }
                }}
                onMouseLeave={(e) => {
                  if (ageCheckboxChecked) {
                    e.currentTarget.style.backgroundColor = '#f8b4d9';
                  }
                }}
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-[#0D0D0D] text-white overflow-x-hidden pb-20 md:pb-0">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-sm border-b border-[#FF4F86]/20">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img
              src="/BiBeeX title 2.png"
              alt="BiBeeX Logo"
              className="h-10 md:h-12"
              style={{ filter: 'drop-shadow(0 0 10px rgba(255, 79, 134, 0.3))' }}
            />
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="hover:text-[#FF4F86] transition-colors duration-300">About</a>
            <a href="#tiers" className="hover:text-[#FF4F86] transition-colors duration-300">Tiers</a>
            <a href="#faq" className="hover:text-[#FF4F86] transition-colors duration-300">FAQ</a>
            <a
              href="#tiers"
              className="bg-[#FF4F86] text-white px-6 py-2 rounded-full font-bold hover:bg-white hover:text-[#FF4F86] transition-all duration-300 box-glow"
            >
              Unlock Access
            </a>
          </div>
          <a
            href="#tiers"
            className="md:hidden bg-[#FF4F86] text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-white hover:text-[#FF4F86] transition-all duration-300 box-glow"
          >
            Unlock Access
          </a>
        </nav>
      </header>

      <section id="cta" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFE5F0] via-[#FFD4E5] to-[#FFE8D9] opacity-95"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#FFF0F5]/80 via-transparent to-[#FFF5E6]/60"></div>

        <div className="absolute top-32 left-16 opacity-20 blur-3xl w-96 h-96 bg-gradient-to-br from-[#FF4F86] to-[#D9A63A] rounded-full animate-float"></div>
        <div className="absolute bottom-24 right-20 opacity-15 blur-3xl w-80 h-80 bg-gradient-to-br from-[#D9A63A] to-[#FF4F86] rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>

        <div className="absolute top-24 right-24 animate-float">
          <Sparkles className="w-8 h-8 text-[#D9A63A] opacity-40" />
        </div>
        <div className="absolute bottom-32 left-32 animate-float" style={{ animationDelay: '1s' }}>
          <Sparkles className="w-6 h-6 text-[#FF4F86] opacity-30" />
        </div>

        <div className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center">
          {showEmailGate && (
            <div className="mb-8 w-full max-w-md animate-fade-in">
              <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 border-2 border-[#f8b4d9]">
                <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                  Start Your Journey
                </h3>
                <p className="text-gray-600 text-center mb-6">
                  Enter your details to begin chatting with BiBeeX
                </p>
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Name (optional)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f8b4d9] focus:outline-none text-gray-800 transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Email *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#f8b4d9] focus:outline-none text-gray-800 transition-colors"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting || !email}
                    className="w-full px-6 py-4 rounded-xl font-bold text-lg text-white transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{ backgroundColor: '#f8b4d9' }}
                    onMouseEnter={(e) => {
                      if (!isSubmitting && email) {
                        e.currentTarget.style.backgroundColor = '#f09fc9';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSubmitting) {
                        e.currentTarget.style.backgroundColor = '#f8b4d9';
                      }
                    }}
                  >
                    <span>{isSubmitting ? 'Opening chat...' : 'Start chat with BiBeeX'}</span>
                    <span>💬</span>
                  </button>
                </form>
                <p className="text-xs text-gray-500 text-center mt-4">
                  Your information is private and secure
                </p>
              </div>
            </div>
          )}

          <div className="mb-12 max-w-xl mx-auto animate-scale-in">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#FF4F86]/20 to-[#D9A63A]/20 rounded-full blur-2xl"></div>
              <img
                src="/BiBeeX site landing page copy.png"
                alt="BiBeeX"
                className="relative w-full h-auto rounded-full shadow-2xl border-4 border-white/80"
                style={{ filter: 'drop-shadow(0 20px 40px rgba(255, 79, 134, 0.25))' }}
              />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 text-center bg-gradient-to-r from-[#FF4F86] to-[#D9A63A] bg-clip-text text-transparent animate-fade-in" style={{ fontFamily: 'Georgia, serif', animationDelay: '0.2s' }}>
            Where Elegance<br />Meets Desire
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed text-center text-gray-800 font-light animate-fade-in" style={{ animationDelay: '0.4s' }}>
            Step into an intimate world of beauty, charm, and artistry.<br />
            <span className="font-semibold text-[#FF4F86]">Unlock exclusive moments crafted just for you.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8 animate-fade-in" style={{ animationDelay: '0.6s' }}>
            <a
              href="https://nowpayments.io/payment/?iid=6060429293&source=button&amount=50"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (window.gtag) {
                  window.gtag('event', 'exclusive_payment_click', {
                    event_category: 'conversion',
                    event_label: 'hero_cta_exclusive_tier',
                    value: 50
                  });
                }
              }}
              className="group relative w-full sm:w-auto bg-gradient-to-r from-[#FF4F86] to-[#D9A63A] text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-3"
              style={{ boxShadow: '0 10px 30px rgba(255, 79, 134, 0.3)' }}
            >
              <Lock className="w-6 h-6" />
              <span>Exclusive VIP Access</span>
            </a>

            <a
              href="https://nowpayments.io/payment/?iid=6060429293&source=button&amount=25"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto bg-white text-[#FF4F86] px-10 py-5 rounded-full font-bold text-lg border-2 border-[#FF4F86] hover:bg-[#FF4F86] hover:text-white hover:scale-105 hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-3"
            >
              <Heart className="w-6 h-6" />
              <span>Support the Art</span>
            </a>
          </div>

          <p className="text-sm text-gray-600 flex items-center space-x-2 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <Sparkles className="w-4 h-4 text-[#D9A63A]" />
            <span>Secure • Private • Instant Access</span>
          </p>
        </div>

        <div className="absolute bottom-12 right-12 animate-fade-in" style={{ animationDelay: '1s' }}>
          <img
            src="/BiBeeX title 2.png"
            alt="BiBeeX Logo"
            className="h-16 md:h-20 opacity-80"
            style={{ filter: 'drop-shadow(0 4px 12px rgba(255, 79, 134, 0.3))' }}
          />
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-[#FF4F86]" />
        </div>
      </section>

      <section id="tiers" className="py-20 px-4 text-center bg-gradient-to-b from-[#0D0D0D] to-[#1a0a0f]">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-3xl md:text-5xl font-black mb-8 neon-glow text-[#FF4F86]">
            Choose Your Access Level
          </h2>

          <p className="mx-auto mb-12 max-w-2xl text-base md:text-lg leading-relaxed text-white/90">
            Support BiBeeX and unlock exclusive AI-generated content
          </p>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-[#0D0D0D]/80 backdrop-blur-sm border-2 border-[#D9A63A] rounded-3xl p-8 hover:scale-105 transition-transform duration-300">
              <div className="text-5xl mb-4">💖</div>
              <h3 className="text-2xl font-bold text-[#D9A63A] mb-4">Supporter Tier</h3>
              <div className="text-4xl font-black text-white mb-6">$25</div>
              <ul className="text-left space-y-3 mb-8 text-gray-300">
                <li className="flex items-start space-x-2">
                  <Sparkles className="w-5 h-5 text-[#D9A63A] flex-shrink-0 mt-1" />
                  <span>Exclusive photo sets</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Sparkles className="w-5 h-5 text-[#D9A63A] flex-shrink-0 mt-1" />
                  <span>Supporter badge</span>
                </li>
              </ul>
              <a
                href="https://nowpayments.io/payment/?iid=6060429293&source=button&amount=25"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-[#D9A63A] text-[#111111] px-6 py-4 rounded-full font-bold text-lg hover:bg-white transition-all duration-300 box-glow"
              >
                Unlock Supporter Access
              </a>
            </div>

            <div className="bg-[#0D0D0D]/80 backdrop-blur-sm border-2 border-[#FF4F86] rounded-3xl p-8 hover:scale-105 transition-transform duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-[#FF4F86] text-white px-4 py-1 text-sm font-bold rounded-bl-xl">POPULAR</div>
              <div className="text-5xl mb-4">🔥</div>
              <h3 className="text-2xl font-bold text-[#FF4F86] mb-4">Exclusive GF Tier</h3>
              <div className="text-4xl font-black text-white mb-2">$50<span className="text-lg text-gray-400 font-normal"> / month</span></div>
              <ul className="text-left space-y-3 mb-8 text-gray-300">
                <li className="flex items-start space-x-2">
                  <Sparkles className="w-5 h-5 text-[#FF4F86] flex-shrink-0 mt-1" />
                  <span>All Supporter Tier benefits</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Sparkles className="w-5 h-5 text-[#FF4F86] flex-shrink-0 mt-1" />
                  <span>VIP photo & video sets</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Sparkles className="w-5 h-5 text-[#FF4F86] flex-shrink-0 mt-1" />
                  <span>Private POV gallery access</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Sparkles className="w-5 h-5 text-[#FF4F86] flex-shrink-0 mt-1" />
                  <span>Content on demand (custom themes/outfits)</span>
                </li>
                <li className="flex items-start space-x-2">
                  <Sparkles className="w-5 h-5 text-[#FF4F86] flex-shrink-0 mt-1" />
                  <span>Priority chat access with BiBeeX</span>
                </li>
              </ul>
              <a
                href="https://nowpayments.io/payment/?iid=6060429293&source=button&amount=50"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (window.gtag) {
                    window.gtag('event', 'exclusive_payment_click', {
                      event_category: 'conversion',
                      event_label: 'pricing_section_exclusive_tier',
                      value: 50
                    });
                  }
                }}
                className="block w-full bg-gradient-to-r from-[#FF4F86] to-[#D9A63A] text-white px-6 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 box-glow"
              >
                Unlock Exclusive Tier
              </a>
            </div>
          </div>

          <p className="text-sm text-gray-400 mt-8">
            <Sparkles className="inline w-4 h-4 text-[#D9A63A]" /> Secure payments via USDT, ETH, BTC, BNB & more
          </p>
        </div>
      </section>

      <section id="about" className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0D] via-[#1a0a0f] to-[#0D0D0D]"></div>

        <div className="relative z-10 container mx-auto max-w-4xl">
          <div className="bg-[#0D0D0D]/80 backdrop-blur-sm border border-[#FF4F86]/30 rounded-3xl p-8 md:p-12 box-glow">
            <h2 className="text-3xl md:text-5xl font-black mb-8 text-center neon-glow text-[#FF4F86]" style={{ fontFamily: 'Georgia, serif' }}>
              About Me
            </h2>

            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-center text-base md:text-lg">
                <span className="text-[#D9A63A] font-semibold">Born in Kentucky</span>, raised with sunshine in my soul and a love for simple pleasures — yoga at dawn, a swing on the golf course, the scent of fresh coffee, and the sparkle of a perfectly decorated room.
              </p>

              <p className="text-center text-xl italic font-semibold">
                I'm <span className="text-[#FF4F86] font-bold">BiBeeX</span> — a dreamer who loves to tease, connect, and inspire desire.
              </p>

              <p className="text-center text-base md:text-lg">
                I believe beauty isn't just what you see… it's what you <span className="text-[#D9A63A] font-bold">feel</span>. It's a heartbeat, a spark, a glance that lingers a little too long.
              </p>

              <p className="text-center text-base md:text-lg">
                I adore music that makes me move, laughter that breaks the silence, and people who dare to look beyond the surface. Life, to me, is an endless dance between <span className="text-[#FF4F86] font-semibold">elegance and temptation</span> — soft enough to touch, wild enough to remember.
              </p>

              <div className="mt-8 p-6 bg-gradient-to-r from-[#FF4F86]/20 to-[#D9A63A]/20 rounded-xl border-2 border-[#FF4F86]/50 text-center">
                <p className="text-xl md:text-2xl font-bold text-[#FF4F86]" style={{ fontFamily: 'Georgia, serif' }}>
                  I'm here to share that dance with you — one moment, one breath, one story at a time.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-8">
                <div className="flex items-start space-x-3 bg-[#4A1528]/20 p-4 rounded-xl border border-[#FF4F86]/20">
                  <Heart className="w-6 h-6 text-[#FF4F86] fill-[#FF4F86] flex-shrink-0 mt-1" />
                  <span>Premium AI-generated content</span>
                </div>

                <div className="flex items-start space-x-3 bg-[#4A1528]/20 p-4 rounded-xl border border-[#D9A63A]/20">
                  <Heart className="w-6 h-6 text-[#D9A63A] fill-[#D9A63A] flex-shrink-0 mt-1" />
                  <span>Exclusive photo & video sets</span>
                </div>

                <div className="flex items-start space-x-3 bg-[#4A1528]/20 p-4 rounded-xl border border-[#FF4F86]/20">
                  <Heart className="w-6 h-6 text-[#FF4F86] fill-[#FF4F86] flex-shrink-0 mt-1" />
                  <span>VIP private galleries</span>
                </div>

                <div className="flex items-start space-x-3 bg-[#4A1528]/20 p-4 rounded-xl border border-[#D9A63A]/20">
                  <Heart className="w-6 h-6 text-[#D9A63A] fill-[#D9A63A] flex-shrink-0 mt-1" />
                  <span>Regular content updates</span>
                </div>
              </div>

              <p className="text-center text-lg mt-8 italic">
                Fast, private, and <span className="text-[#D9A63A] font-bold">crypto-friendly</span>.
                <br />
                Support the art of AI creation and unlock exclusive access today.
              </p>
            </div>
          </div>
        </div>
      </section>


      <section id="faq" className="py-20 px-4 bg-gradient-to-b from-[#0D0D0D] to-[#1a0a0f]">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-black mb-12 text-center neon-glow text-[#FF4F86]">
            Frequently Asked Questions
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#0D0D0D]/80 backdrop-blur-sm border border-[#FF4F86]/30 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[#4A1528]/20 transition-colors duration-300"
                >
                  <span className="font-bold text-lg">{faq.question}</span>
                  <ChevronDown
                    className={`w-6 h-6 text-[#FF4F86] transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="px-6 pb-4 text-gray-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 border-t border-[#FF4F86]/20 bg-[#0D0D0D]">
        <div className="container mx-auto">
          <div className="text-center space-y-4">
            <p className="text-sm text-gray-400">
              &copy; {currentYear} BiBeeX. All rights reserved.
            </p>
            <p className="text-xs text-gray-500 max-w-2xl mx-auto">
              <strong>18+ | AI-generated content</strong>
            </p>
            <p className="text-xs mt-2">
              <button
                onClick={() => setShowTermsPopup(true)}
                className="text-[#f8b0dc] hover:text-[#FF4F86] transition-colors duration-200 underline-offset-4 hover:underline"
              >
                Terms of Use & Privacy Policy
              </button>
            </p>
          </div>
        </div>
      </footer>
      </div>

      {showTermsPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
          style={{ background: 'rgba(0, 0, 0, 0.7)' }}
          onClick={() => setShowTermsPopup(false)}
        >
          <div
            className="relative max-w-3xl w-full max-h-[85vh] overflow-y-auto bg-gradient-to-br from-[#f9a4d9] to-[#f4d6a3] rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'slideUp 0.3s ease-out' }}
          >
            <div className="sticky top-0 bg-gradient-to-r from-[#FF4F86] to-[#D9A63A] px-6 py-4 flex justify-between items-center border-b-2 border-white/20">
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
                Terms of Use & Privacy Policy
              </h2>
              <button
                onClick={() => setShowTermsPopup(false)}
                className="text-[#f8e8b0] hover:text-white transition-colors duration-200 p-1"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 md:p-8 text-[#2d1b1e] space-y-6">
              <div className="bg-white/40 rounded-lg p-6 border-2 border-white/60">
                <p className="text-lg font-semibold mb-3" style={{ fontFamily: 'Georgia, serif' }}>
                  BiBeeX.me is a digital lifestyle and entertainment experience created for adults (18+).
                </p>
                <p className="text-base">
                  By continuing to use this site, you confirm that you are of legal age and agree to the following:
                </p>
              </div>

              <div className="space-y-4 text-base leading-relaxed">
                <p>
                  <strong>• BiBeeX is an AI Girlfriend and digital companion service,</strong> offering artistic and sensual pre-generated content.
                </p>

                <p>
                  <strong>• All photos, videos, and media are pre-created,</strong> manually verified, and do not represent real individuals.
                </p>

                <p>
                  <strong>• The site does not generate prompts or allow custom AI generations.</strong> All content is fixed, curated, and created beforehand.
                </p>

                <p>
                  <strong>• All experiences are fictional, controlled, and pre-approved</strong> for entertainment and emotional engagement.
                </p>

                <p>
                  <strong>• BiBeeX does not store user data, payment info, or private content.</strong>
                </p>

                <p>
                  <strong>• Access is restricted to users aged 18+</strong> or the age of majority in their jurisdiction.
                </p>

                <p>
                  <strong>• Cookies and anonymous analytics may be used</strong> to improve performance and UX.
                </p>

                <p>
                  <strong>• All intellectual property</strong> (images, logos, videos, text) <strong>belongs to BiBeeX.</strong>
                </p>

                <p>
                  <strong>• Misuse, copying, or redistribution is strictly prohibited</strong> and may lead to access removal.
                </p>

                <p>
                  <strong>• For privacy or support inquiries,</strong> contact <a href="mailto:vip@bibeex.me" className="text-[#FF4F86] font-semibold hover:underline">vip@bibeex.me</a>.
                </p>
              </div>

              <div className="bg-gradient-to-r from-[#FF4F86]/20 to-[#D9A63A]/20 rounded-lg p-6 border-2 border-[#FF4F86]/40 mt-6">
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Georgia, serif' }}>
                  Summary:
                </h3>
                <ul className="space-y-2 text-base">
                  <li>✓ BiBeeX.me is a <strong>pre-generated AI Girlfriend experience</strong> for adults (18+).</li>
                  <li>✓ It does <strong>not use live AI prompts</strong> or depict real people.</li>
                  <li>✓ All media is <strong>pre-created and verified</strong> for artistic and entertainment purposes only.</li>
                </ul>
              </div>

              <div className="text-center pt-4">
                <button
                  onClick={() => setShowTermsPopup(false)}
                  className="bg-gradient-to-r from-[#FF4F86] to-[#D9A63A] text-white px-8 py-3 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  I Understand
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-[#0D0D0D]/95 backdrop-blur-sm border-t border-[#FF4F86]/30 z-40 p-3">
        <div className="flex gap-2">
          <a
            href="https://nowpayments.io/payment/?iid=6060429293&source=button&amount=25"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-[#D9A63A] text-[#111111] px-4 py-3 rounded-full font-bold text-sm hover:bg-white transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Heart className="w-4 h-4" />
            <span>$25</span>
          </a>
          <a
            href="https://nowpayments.io/payment/?iid=6060429293&source=button&amount=50"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-gradient-to-r from-[#FF4F86] to-[#D9A63A] text-white px-4 py-3 rounded-full font-bold text-sm hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
          >
            <Lock className="w-4 h-4" />
            <span>$50</span>
          </a>
        </div>
      </div>
    </>
  );
}

export default App;