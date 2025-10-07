import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Sparkles } from 'lucide-react';

export default function ThankYou() {
  useEffect(() => {
    if (window.gtag) {
      window.gtag('event', 'exclusive_payment_success', {
        event_category: 'conversion',
        event_label: 'bibeex_exclusive_tier_payment',
        value: 50
      });
    }

    const urlParams = new URLSearchParams(window.location.search);
    const email = urlParams.get('email') || localStorage.getItem('bibeexEmail');

    if (email) {
      sendWelcomeEmail(email);
    }
  }, []);

  const sendWelcomeEmail = async (email: string) => {
    try {
      await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-welcome-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ email }),
      });
    } catch (error) {
      console.error('Error sending welcome email:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFE5F0] via-[#FFD4E5] to-[#FFE8D9] flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center border-2 border-[#f8b4d9]">
        <div className="mb-6">
          <CheckCircle className="w-20 h-20 text-[#FF4F86] mx-auto" />
        </div>

        <h1 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-[#FF4F86] to-[#D9A63A] bg-clip-text text-transparent" style={{ fontFamily: 'Georgia, serif' }}>
          Thank You!
        </h1>

        <p className="text-xl md:text-2xl text-gray-800 mb-8 leading-relaxed">
          Your payment is confirmed. Check your inbox for your <span className="font-bold text-[#FF4F86]">Exclusive GF Tier</span> link.
        </p>

        <div className="bg-gradient-to-r from-[#FF4F86]/10 to-[#D9A63A]/10 rounded-xl p-6 mb-8 border-2 border-[#f8b4d9]">
          <p className="text-gray-700 mb-4">
            <Sparkles className="inline w-5 h-5 text-[#D9A63A] mr-2" />
            Your exclusive access link has been sent to your email
          </p>
          <p className="text-sm text-gray-600">
            Didn't receive it? Check your spam folder or contact support
          </p>
        </div>

        <Link
          to="/"
          className="inline-block bg-gradient-to-r from-[#FF4F86] to-[#D9A63A] text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300"
          style={{ boxShadow: '0 10px 30px rgba(255, 79, 134, 0.3)' }}
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
