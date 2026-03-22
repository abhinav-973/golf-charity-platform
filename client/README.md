# Golf Charity Platform

> Full-stack subscription platform combining golf score tracking with charitable giving and prize draws.

**Built for**: Digital Heroes Full-Stack Trainee Selection  
**Submission Date**: March 22, 2026

---

## 🚀 Live Demo

**Production URL**: https://your-app.vercel.app  
**Admin Panel**: https://your-app.vercel.app/admin

---

## 🔐 Test Credentials

### User Account
- Email: `test@example.com`
- Password: `password123`

### Admin Account  
- Email: `vabhinav898@gmail.com`
- Password: [your-password]

---

## ✅ Features Implemented

### Core Features
- ✅ User Authentication (Supabase Auth)
- ✅ Subscription Management (Active/Inactive status tracking)
- ✅ Golf Score Entry (Stableford, 1-45, rolling 5-score system)
- ✅ Charity Selection (10-100% donation slider, 5 partner charities)
- ✅ Monthly Draw Engine (Random 5-number generation, prize pool calculation)
- ✅ Admin Panel (User management, draw execution, charity overview)
- ✅ User Dashboard (All required modules in one view)
- ✅ Modern UI (Emotion-driven design, charity-first approach)

### Technical Implementation
- ✅ React + Vite frontend
- ✅ Supabase backend (PostgreSQL + Auth + Storage)
- ✅ Row Level Security (RLS) policies
- ✅ Database triggers (auto-create profile, auto-delete old scores)
- ✅ Responsive design (mobile-first)
- ✅ Service layer architecture

---

## 🗄️ Database Schema

**6 Tables:**
- `profiles` - User data with subscription fields
- `golf_scores` - Score entries (max 5 per user, auto-managed)
- `charities` - Charity directory
- `draws` - Monthly draw results
- `winners` - Winner records with verification status
- `charity_contributions` - Donation tracking

**3 Triggers:**
- Auto-create profile on signup
- Auto-delete oldest score when > 5
- Update timestamp on profile changes

---

## 🛠️ Tech Stack

**Frontend:**
- React 18
- Vite
- React Router
- Tailwind CSS

**Backend:**
- Supabase (PostgreSQL + Auth + Realtime)
- Row Level Security (RLS)
- Database Triggers

**Deployment:**
- Vercel (Frontend)
- Supabase Cloud (Backend)

---

## 📦 Local Setup
```bash
# Clone repository
git clone [your-repo-url]
cd golf-charity-platform

# Install dependencies
npm install

# Create .env file
# Add these variables:
# VITE_SUPABASE_URL=your_supabase_url
# VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Run development server
npm run dev

# Build for production
npm run build
```

---

## 💳 Stripe Integration (Phase 2)

**Current Status:** Demo Mode  
**Architecture:** Production-ready, not deployed

### Why Not Implemented
- Requires backend server deployment (Vercel Functions/Railway)
- Stripe webhook endpoint configuration
- Time constraint: Prioritized core business logic

### Demo Mode Behavior
- Clicking "Subscribe" activates subscription in database
- User receives confirmation alert
- All features work as if payment succeeded

### Production Readiness
```javascript
// Service layer supports Stripe
async createCheckoutSession(plan) {
  // POST to /api/create-checkout
  // Returns Stripe session URL
  // Redirects to hosted checkout
}

async handleWebhook(stripeEvent) {
  // Verifies webhook signature
  // Updates subscription on payment success
}
```

---

## 🎯 Technical Decisions

1. **Supabase over custom backend**: Faster development, built-in auth, real-time capabilities
2. **Rolling 5-score via trigger**: Data integrity enforced at database level
3. **Simple random draw**: MVP approach, algorithmic version documented for v2
4. **Demo mode for payments**: Working features prioritized over partial Stripe integration

---

## 📊 Known Limitations & Phase 2

### Not Yet Implemented
- [ ] Stripe payment processing (architecture ready)
- [ ] Email notifications (Supabase triggers prepared)
- [ ] Algorithmic draw system (random working, algorithm documented)
- [ ] Winner proof upload (UI ready, storage integration needed)
- [ ] Multi-country expansion (schema supports)

### Why These Are Phase 2
- Core business logic takes priority
- Architecture supports easy integration
- Better to have working features than half-done complex ones

---

## 🧪 Testing Checklist

✅ User signup & login  
✅ Score entry (1-45 validation)  
✅ Rolling 5-score system  
✅ Charity selection  
✅ Admin draw execution  
✅ Prize pool calculation  
✅ Dashboard modules  
✅ Admin panel CRUD  
✅ Responsive design  
✅ RLS security  

---

## 📞 Contact

**Developer**: Abhinav Singh  
**Email**: vabhinav898@gmail.com  
**Submission**: Digital Heroes Full-Stack Trainee Selection

---

**Thank you for reviewing my submission!** 🚀