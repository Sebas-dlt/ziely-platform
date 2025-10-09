# Ziely Platform - Phase 1: Foundation UI

## 🎯 Overview

Ziely is an AI-powered crowdsolving platform that connects businesses with top LATAM developers to solve real-world challenges. This Phase 1 implementation fo## 📚 Documentation

- **[AI Code Review with Gemini](./PR_REVIEW_GEMINI.md)** - Complete guide for AI-powered code review
- **[GitHub PR Review Setup](./PR_REVIEW_GITHUB_ACTIONS.md)** - Setup guide for automated PR reviews
- **[Analytics Implementation](./ANALYTICS_IMPLEMENTATION.md)** - Datadog RUM integration details
- **[Business Model](./docs/ZIELY_BUSINESS_MODEL.md)** - Platform business model and monetization
- **[Pitch Deck for Investors](./docs/PITCH_DECK_INVESTORS.md)** - Investment opportunity
- **[Pitch Deck for Developers](./docs/PITCH_DECK_DEVELOPERS.md)** - Why join Ziely
- **[Work Plan](./PLAN_DE_TRABAJO_ZIELY.md)** - Project roadmap and phases creating a compelling foundation UI that showcases the platform's core value proposition.

## ✨ Features Implemented

### Core Platform
- **Hero Section**: Compelling value proposition with animated visuals
- **Features Section**: AI-guided problem solving, vetted LATAM talent showcase
- **Testimonials**: Social proof with client success stories
- **Call-to-Action**: Lead generation and conversion optimization
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### 🤖 AI Code Review (NEW)
- **Automated PoC Review**: AI-powered code analysis using Google Gemini 2.5 Flash
- **GitHub PR Integration**: Automatic review of Pull Requests via GitHub Actions
- **Multi-Criteria Evaluation**: Security, performance, quality, best practices
- **Issue Detection**: Critical bugs, security vulnerabilities, performance issues
- **Actionable Insights**: Specific suggestions for improvement
- **Cost-Effective**: Free tier with generous limits (1M tokens/day)

### 📊 Analytics & Monitoring
- **Datadog RUM**: Real User Monitoring integration
- **Performance Tracking**: Monitor async operations and API calls
- **Error Tracking**: Automatic error logging and alerting
- **User Analytics**: Track user journeys and conversions
- **Token Consumption**: Monitor AI API usage and costs

### Technical Stack
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for development and build
- **Google Gemini 2.5 Flash** for AI code review
- **GitHub Actions** for automated PR reviews
- **Datadog RUM** for monitoring
- **Responsive Design** with mobile-first approach

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env and add your API keys:
# - VITE_GEMINI_API_KEY (get from https://makersuite.google.com/app/apikey)
# - VITE_DATADOG_* (already configured)

# Start development server
npm run dev

# Build for production
npm run build
```

### Environment Variables

Create a `.env` file in the root directory:

```env
# Datadog RUM (Analytics & Monitoring)
VITE_DATADOG_APPLICATION_ID=2597ebd0-32a3-45c6-9e19-b9c52f487551
VITE_DATADOG_CLIENT_TOKEN=pub49747b743af0df8e76c9e1aff64f80f1
VITE_DATADOG_SITE=us5.datadoghq.com
VITE_DATADOG_SERVICE=ziely-platform
VITE_DATADOG_ENV=development

# AI Code Review - Google Gemini
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

**Get Gemini API Key**: https://makersuite.google.com/app/apikey

## 🤖 GitHub Actions - Automated PR Review

The platform includes an automated PR review system using GitHub Actions and Gemini 2.5 Flash.

### Setup GitHub Actions

1. **Add Gemini API Key to GitHub Secrets**:
   - Go to your repository on GitHub
   - Navigate to: `Settings` → `Secrets and variables` → `Actions`
   - Click `New repository secret`
   - Name: `GEMINI_API_KEY`
   - Value: Your Gemini API key from https://makersuite.google.com/app/apikey
   - Click `Add secret`

2. **Enable GitHub Actions**:
   - Go to `Actions` tab in your repository
   - If asked, enable workflows
   - The AI Code Review workflow will now run automatically on every PR

3. **How it works**:
   - Creates a PR → GitHub Action triggers automatically
   - AI analyzes the code changes (diff)
   - Posts a detailed review comment on the PR
   - Blocks merge if critical issues are found
   - Updates comment if you push new changes

### GitHub Action Features

✅ **Automatic Triggers**: Runs on PR open, update, or reopen  
✅ **Smart Analysis**: Only reviews code files (ignores configs/docs)  
✅ **Detailed Comments**: Score, issues, suggestions, and strengths  
✅ **Critical Blocking**: Prevents merge if critical issues found  
✅ **Multi-language**: Supports 15+ programming languages  
✅ **Cost-Free**: Uses free Gemini API tier  

### Example PR Comment

```markdown
## 🤖 AI Code Review (Gemini 2.5 Flash)

🟢 Score: 85/100

### 📊 Summary
The PR introduces solid authentication improvements with good error handling.
Minor security concerns need addressing before merge.

### 🐛 Issues Found (2)

#### 🟠 HIGH (1)
- **`src/auth/login.ts`** (line 45)
  - **Type:** security
  - **Issue:** Password logged to console in production
  - **💡 Suggestion:** Remove console.log or sanitize sensitive data

#### 🟡 MEDIUM (1)
- **`src/utils/validation.ts`** (line 23)
  - **Type:** best-practice
  - **Issue:** Email regex doesn't handle edge cases
  - **💡 Suggestion:** Use validator.js library

### ✨ Strengths
- Excellent TypeScript typing throughout
- Comprehensive error handling
- Good test coverage

### 💡 Recommendations
- Add rate limiting to login endpoint
- Consider using bcrypt for password hashing
- Extract magic strings to constants

---
⏱️ *Estimated effort: 1-2 hours* | 🔋 *Powered by Gemini 2.5 Flash*
```

### Workflow Files

The AI review system consists of:
- `.github/workflows/ai-code-review.yml` - GitHub Actions configuration
- `.github/scripts/ai-review.js` - Review logic with Gemini
- `.github/scripts/package.json` - Dependencies

**Get Gemini API Key**: https://makersuite.google.com/app/apikey

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero/                    # Main hero section
│   ├── Features/                # Platform features showcase
│   ├── Testimonials/            # Client testimonials
│   ├── CTA/                     # Call-to-action section
│   ├── Layout/                  # Header, Footer, Layout
│   ├── ProjectPage/             # Project and PoC management
│   │   ├── PocSubmissions.tsx   # PoC review with AI
│   │   └── ...
│   ├── ErrorBoundary/           # Error tracking
│   └── UI/                      # Reusable UI components
├── services/
│   └── prReview/                # AI Code Review services
│       ├── AICodeReviewer.ts    # Gemini integration
│       └── PocReviewService.ts  # PoC review logic
├── contexts/
│   └── AnalyticsContext.tsx     # Global analytics
├── hooks/
│   └── useAnalytics.ts          # Analytics hook
├── utils/
│   └── performanceMonitoring.ts # Performance tracking
├── styles/
│   └── ai-review.css            # AI review styles
├── datadog.js                   # Datadog initialization
├── App.tsx                      # Main application
├── main.tsx                     # Entry point
├── index.css                    # Global styles
└── .github/
    ├── workflows/
    │   └── ai-code-review.yml   # GitHub Actions workflow
    └── scripts/
        ├── ai-review.js         # PR review script
        └── package.json         # Dependencies
```

## 🎨 Design System

### Colors
- **Primary**: Emerald (emerald-500, emerald-600)
- **Secondary**: Blue, Orange, Purple variants
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Headings**: Poppins font family
- **Body**: Inter font family
- **Responsive**: Mobile-first scaling

### Components
- **Buttons**: Multiple variants (primary, secondary, outline, ghost)
- **Cards**: Hover effects and micro-interactions
- **Animations**: Subtle floating and pulse effects

## � Documentation

- **[AI Code Review with Gemini](./PR_REVIEW_GEMINI.md)** - Complete guide for AI-powered code review
- **[Analytics Implementation](./ANALYTICS_IMPLEMENTATION.md)** - Datadog RUM integration details
- **[Business Model](./docs/ZIELY_BUSINESS_MODEL.md)** - Platform business model and monetization
- **[Pitch Deck for Investors](./docs/PITCH_DECK_INVESTORS.md)** - Investment opportunity
- **[Pitch Deck for Developers](./docs/PITCH_DECK_DEVELOPERS.md)** - Why join Ziely
- **[Work Plan](./PLAN_DE_TRABAJO_ZIELY.md)** - Project roadmap and phases

## �🔄 Next Steps (Phase 2)

### Authentication & User Management
- [ ] User registration/login system
- [ ] Developer and client profiles
- [ ] Role-based access control

### Core Platform Features
- [ ] Project creation and management
- [ ] AI-powered developer matching
- [ ] Real-time collaboration tools
- [ ] Payment integration

### Advanced Features
- [ ] Rating and review system
- [ ] Advanced search and filtering
- [ ] Analytics dashboard
- [ ] Mobile app development

## 🛡️ Security Considerations

- Input validation and sanitization
- Secure authentication implementation
- Data encryption for sensitive information
- GDPR compliance for user data

## 📊 Performance Optimization

- Lazy loading for components
- Image optimization
- Code splitting
- CDN integration for assets

## 🌐 Deployment

The application is deployed on Bolt Hosting and can be accessed at:
https://ziely-platform-phase-nrp7.bolt.host

## 📝 License

This project is proprietary and confidential.

## 🤝 Contributing

This is a private project. For questions or contributions, please contact the development team.