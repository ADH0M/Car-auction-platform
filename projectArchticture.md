# Car auction platform

```ts

src/
├── app/                          # Next.js ,App-router
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   ├── callback/nafath/route.ts  # OAuth2 redirect handler
│   │   └── verify-otp/page.tsx
│   │
│   ├── (public)/
│   │   ├── page.tsx              # Home + Featured Auctions
│   │   ├── cars/page.tsx         # Browse & Filter
│   │   ├── cars/[id]/page.tsx    # Car Details + Mogen Score
│   │   ├── auctions/page.tsx     # Live & Upcoming Auctions
│   │   ├── auctions/[id]/page.tsx # Real-time Bidding UI
│   │   ├── financing/page.tsx    # Loan/Lease Request Form
│   │   └── legal/{terms,privacy}/page.tsx
│   │
│   ├── (dashboard)/              # Authenticated Users (Individual/Company)
│   │   ├── layout.tsx            # Role-aware sidebar + Nafath guard
│   │   ├── page.tsx              # Overview (Auctions, Bids, Notifications)
│   │   ├── my-listings/          # Cars submitted by user
│   │   ├── my-auctions/          # Participating & Won auctions
│   │   ├── bids/                 # Auto-bid rules & history
│   │   ├── payments/             # Bank transfers, Escrow status, receipts
│   │   ├── subscriptions/        # VIP plans, priority access
│   │   ├── disputes/             # 5-stage dispute tracking
│   │   └── settings/             # Profile, Nafath link, notifications
│   │
│   ├── (admin)/                  # Platform Administration
│   │   ├── layout.tsx            # Strict RBAC guard
│   │   ├── page.tsx              # KPIs, Live Auction Monitor
│   │   ├── users/                # Manage individuals & companies
│   │   ├── listings/             # Admin Review + Mogen Approval
│   │   ├── auctions/             # Start/Stop, Fee config, Watchlist
│   │   ├── payments/             # Escrow reconciliation, bank logs
│   │   ├── penalties/            # Fine tracking, grace period enforcement
│   │   ├── disputes/             # Mediation → Ministry → Arbitration
│   │   ├── reports/              # BI dashboards, export CSV/PDF
│   │   └── system/               # Cron logs, webhook failures, audit trail
│   │
│   ├── api/                      # BFF & Webhooks (if not fully decoupled)
│   │   ├── webhooks/payment/route.ts   # Gateway & Escrow events
│   │   ├── webhooks/nafath/route.ts    # Token refresh / logout sync
│   │   └── cron/auctions/route.ts      # Vercel Cron: close auctions, apply fines
│   │
│   ├── middleware.ts             # Route protection, Nafath session, rate-limit
│   ├── layout.tsx                # Global providers (Query, Theme, Toast, WS)
│   ├── loading.tsx
│   ├── error.tsx
│   └── not-found.tsx
│
├── features/                     # 🔥 Feature-Sliced Design (Domain-Driven)
│   ├── auth/
│   │   ├── components/           # NafathLogin, OTPInput, SessionGuard
│   │   ├── hooks/                # useNafathSession, useRoleCheck
│   │   ├── services/             # nafath-auth.ts, session-manager.ts
│   │   ├── schemas/              # login.zod.ts, otp.zod.ts
│   │   └── types.ts
│   │
│   ├── cars/
│   │   ├── components/           # CarCard, CarForm, MediaUploader, MogenBadge
│   │   ├── hooks/                # useCarList, useCarSubmit
│   │   ├── services/             # car-api.ts, media-upload.ts
│   │   ├── schemas/              # listing.zod.ts, inspection.zod.ts
│   │   └── types.ts
│   │
│   ├── auctions/
│   │   ├── components/           # AuctionCard, BidBox, Countdown, AutoBidModal
│   │   ├── hooks/                # useAuctionSocket, usePlaceBid, useAutoBid
│   │   ├── services/             # auction-api.ts
│   │   ├── socket/               # manager.ts (singleton), rooms.ts, events.ts
│   │   ├── schemas/              # bid.zod.ts, auction-config.zod.ts
│   │   └── types.ts
│   │
│   ├── payments/
│   │   ├── components/           # PaymentGateway, BankTransferForm, EscrowStatus
│   │   ├── hooks/                # usePaymentIntent, useEscrowFlow
│   │   ├── services/             # gateway-adapter.ts, escrow-api.ts
│   │   ├── webhooks/             # payment.handler.ts, escrow.handler.ts
│   │   └── types.ts
│   │
│   ├── financing/
│   │   ├── components/           # LoanRequestForm, LeaseOptions, PartnerSelector
│   │   ├── hooks/
│   │   ├── services/             # financing-api.ts, partner-adapter.ts
│   │   └── types.ts
│   │
│   ├── disputes/
│   │   ├── components/           # DisputeTimeline, EvidenceUploader, MediationChat
│   │   ├── hooks/                # useDisputeStage, useEscalate
│   │   ├── services/
│   │   └── types.ts              # 5-stage workflow definition
│   │
│   ├── penalties/
│   │   ├── components/           # FineNotice, GracePeriodTimer, AppealForm
│   │   ├── hooks/                # usePenaltyStatus, usePayFine
│   │   ├── services/             # penalty-scheduler.ts
│   │   └── types.ts
│   │
│   └── notifications/
│       ├── components/           # NotificationBell, PushPermissionPrompt
│       ├── hooks/                # useFCMToken, useNotifications
│       ├── services/             # fcm-service.ts, ws-notifications.ts
│       └── types.ts
│
├── components/
│   ├── ui/                       # shadcn/ui (Button, Dialog, Table, etc.)
│   ├── shared/                   # Cross-domain: Navbar, Footer, Breadcrumbs, ToastProvider
│   └── layouts/                  # MainLayout, DashboardLayout, AdminLayout
│
├── lib/
│   ├── db.ts                     # MongoDB connection pool (if BFF)
│   ├── query-client.ts           # TanStack Query setup
│   ├── socket-client.ts          # Global WS singleton + auto-reconnect
│   ├── api.ts                    # Axios/fetch wrapper with interceptors
│   ├── upload.ts                 # AWS S3 / Cloudinary presigned URLs
│   ├── audit.ts                  # Immutable audit logger
│   └── utils.ts                  # date, currency, validation helpers
│
├── config/
│   ├── env.ts                    # Zod-validated env vars
│   ├── routes.ts                 # Centralized route map + guards
│   └── constants.ts              # Auction durations, fine tiers, Mogen rules
│
├── store/                        # Zustand (UI-only: modals, sidebar, theme, WS status)
├── styles/
│   └── globals.css
├── i18n/                         # (Optional) ar-SA / en-US dictionary
└── types/                        # Global shared contracts (User, Role, ErrorResponse)

```
