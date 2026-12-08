# Social Justice Website

A modern, responsive website for a social justice organization with integrated Razorpay payment gateway for donations.

## Features

- ✅ Modern, responsive design with Tailwind CSS
- ✅ Razorpay payment gateway integration
- ✅ Indian Rupees (₹) currency support
- ✅ Donation system with amount selection
- ✅ One-time and monthly donation options
- ✅ Donor information collection
- ✅ Payment verification and security
- ✅ Event management and gallery
- ✅ Contact forms and admin dashboard
- ✅ Mobile-friendly design

## Payment Integration

### Razorpay Setup

1. **Sign up for Razorpay**
   - Go to [Razorpay](https://razorpay.com) and create an account
   - Complete your business verification

2. **Get API Keys**
   - Navigate to Settings > API Keys
   - Generate a new API key pair
   - Copy the Key ID and Key Secret

3. **Environment Variables**
   Create a `.env.local` file in your project root:
   ```env
   # Razorpay Configuration
   RAZORPAY_KEY_ID=your_razorpay_key_id_here
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret_here
   NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id_here
   ```

### Donation Flow

1. User selects donation amount (₹500, ₹1000, ₹2000, ₹5000, ₹10000) or custom amount
2. User chooses between one-time or monthly donation
3. User fills in personal information
4. Clicks "Proceed to Payment"
5. Razorpay payment modal opens
6. User completes payment
7. Payment is verified on the server
8. User is redirected to thank you page

### API Routes

- `/api/payment/create-order` - Creates a new Razorpay order
- `/api/payment/verify` - Verifies payment signature

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd social-justice-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.local.example` to `.env.local`
   - Add your Razorpay API keys

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Currency Changes

All dollar amounts have been converted to Indian Rupees:
- Event tickets: ₹12,000 per person
- Conference fees: ₹6,000 for professionals, ₹2,000 for students
- Fundraising amounts: ₹75 lakh
- Legal settlements: ₹15 crore

## Security Features

- Payment signatures verified on the server
- Environment variables for sensitive data
- Client-side only receives public key
- Secure payment processing through Razorpay

## Technologies Used

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **UI Components**: Radix UI, shadcn/ui
- **Payment**: Razorpay
- **Icons**: Lucide React

## Project Structure

```
social-justice-website/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── payment/       # Payment-related APIs
│   ├── donate/            # Donation pages
│   └── ...                # Other pages
├── components/            # React components
│   ├── ui/               # UI components
│   └── ...               # Feature components
├── lib/                  # Utility functions
└── public/               # Static assets
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Design System & Retheming Guide

All visual tokens (colors, 9-step scales, typography clamp sizes, 8px spacing, radii, shadows, photo grading, and motion durations/easing) are defined as CSS custom properties in `app/globals.css`.

### Switching Between Warm Accent Presets (1-Line Change)

Three muted, WCAG AA verified warm accents are built in:
- `terracotta` *(Default)* — Soft Terracotta (`#A8593E` light / `#D4886A` dark)
- `brick` — Muted Brick Red (`#9E443E` light / `#D6827B` dark)
- `amber` — Muted Earthy Amber (`#B68731` light with dark ink / `#D4A455` dark)

To switch the entire site's warm accent, update `data-accent` on `<html>` in `app/layout.tsx`:

```tsx
<html lang="en" data-accent="terracotta"> {/* change to "brick" or "amber" */}
```

### Replacing Placeholders & Publishing Real Photos

1. **Statutory credentials & fund allocation**: Replace `[REG_NO]`, `[80G_CERT_NO]`, `[12A_CERT_NO]`, `[TRUST_OR_SOCIETY_ACT]`, and the illustrative fund percentages in `components/trust-transparency.tsx` and `components/footer.tsx` with audited values.
2. **Sample testimonials & partners**: Replace the flagged placeholder entries in `components/testimonials.tsx` and `components/sponsors.tsx` with consented stories and official partner marks.
3. **Photography & alt text**: Publish only photographs with informed participant consent. Write alt text describing **who** is pictured, **what** program is taking place, and **where** (e.g., *"Students receiving school kits during the Tirupati academic drive"*), avoiding vague labels like *"image 1"*.
4. **Optional font self-hosting**: `app/layout.tsx` uses `next/font/google` (`Newsreader` and `Source Sans 3`), which automatically self-hosts subsets at build time with `font-display: swap` and metric-matched fallbacks (zero external runtime requests to Google Fonts).

## License

This project is licensed under the MIT License.