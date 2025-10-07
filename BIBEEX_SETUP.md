# BiBeeX Landing Page - Setup Documentation

## Overview
This is a premium landing page for BiBeeX, featuring AI-generated content with crypto payment integration via NowPayments.

## Environment Variables

Add these to your `.env` file:

```env
# Supabase (already configured)
VITE_SUPABASE_URL=https://0ec90b57d6e95fcbda19832f.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJib2x0IiwicmVmIjoiMGVjOTBiNTdkNmU5NWZjYmRhMTk4MzJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4ODE1NzQsImV4cCI6MTc1ODg4MTU3NH0.9I8-U0x86Ak8t2DGaIk0HfvTSLsAyzdnz-Nw00mMkKw

# NowPayments Configuration
NOWPAY_API_KEY=your_nowpayments_api_key_here

# Google Analytics
GA4_ID_BIBEE=your_ga4_measurement_id_here

# Campaign Tracking
UTM_CAMPAIGN_BIBEE=juicyads_bibeex_2025
```

## Update HTML Template

Replace the GA4 placeholder in `index.html`:
- Change `GA4_ID_BIBEE` to your actual Google Analytics 4 Measurement ID

## Payment Integration

### NowPayments Setup
1. The payment links are already configured with invoice ID `6060429293`
2. Two payment tiers are available:
   - **Support Tier**: $25 (USDT TRC20, ETH, BTC, BNB)
   - **Exclusive Tier**: $50 (USDT TRC20, ETH, BTC, BNB)
3. Payment URLs:
   - $25: `https://nowpayments.io/payment/?iid=6060429293&source=button&amount=25`
   - $50: `https://nowpayments.io/payment/?iid=6060429293&source=button&amount=50`

### Payment Success Redirect
Configure NowPayments to redirect to:
- Success URL: `https://bibeex.me/thank-you`

## Tracking Events

### Google Analytics 4 Events
The following events are tracked:
- `pay_tip_25` - When user clicks $25 payment button
- `pay_tip_50` - When user clicks $50 payment button

### UTM Parameters
Track campaigns using these parameters:
- `utm_source` - Traffic source (e.g., juicyads)
- `utm_medium` - Medium (e.g., banner, native)
- `utm_campaign` - Campaign name (e.g., bibeex_launch_2025)

Example URL:
```
https://bibeex.me/?utm_source=juicyads&utm_medium=banner&utm_campaign=bibeex_launch_2025
```

## Brand Colors
- **Primary Pink**: #FF4F86
- **Gold**: #D9A63A
- **Black**: #111111
- **Background**: #0D0D0D

## Features
- Mobile-first responsive design
- Sticky mobile footer with quick access to payment tiers
- Age verification gate (18+)
- FAQ section
- Two-tier payment system
- Crypto payment support
- GA4 tracking integration
- SEO optimized

## Domain
Production domain: **bibeex.me**

## Deployment Notes
1. Update GA4_ID_BIBEE in `index.html` with your measurement ID
2. Ensure NowPayments invoice ID is correct
3. Configure success redirect URL in NowPayments dashboard
4. Test payment flows for both $25 and $50 tiers
5. Verify GA4 events are firing correctly
6. Test mobile sticky footer on various devices
7. Verify age gate functionality

## Performance Targets
- LCP (Largest Contentful Paint): < 2s on mobile
- Lighthouse Score: > 90
- Image optimization: WebP/AVIF format
- Total page weight: < 1.2 MB

## Build Command
```bash
npm run build
```

## Preview Command
```bash
npm run preview
```
