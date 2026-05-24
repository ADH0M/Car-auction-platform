📘 AI-Driven Development Plan: Arabic-Only Car Auction & Sales Platform
Target AI: Qwen Studio / Cursor / GitHub Copilot
Language Constraint: ARABIC ONLY (UI, notifications, contracts, emails, PDFs, error messages, dates, currency). Strict RTL enforcement. Zero English fallbacks.
Methodology: Sequential Feature-Sliced Delivery. Each phase is a standalone, copy-paste prompt. Execute in order.

🔧 Global Context & Constraints (Run First)
Act as a Senior Full-Stack Engineer specializing in Next.js 14, Node.js/Express, MongoDB, and Socket.io. You are building a Saudi car auction & direct sales platform based on a detailed requirements specification.

STRICT CONSTRAINTS:

1. UI/UX MUST BE ARABIC ONLY. No English strings, no bilingual toggle, no English placeholders.
2. Enforce `dir="rtl"` globally. Use Arabic fonts (Cairo/Tajawal), right-aligned icons, RTL-friendly layouts.
3. Format all dates using `Intl.DateTimeFormat('ar-SA')` and currency using `Intl.NumberFormat('ar-SA', { currency: 'SAR' })`.
4. Follow Feature-Sliced Design. Separate concerns: `features/`, `lib/`, `components/ui/`, `app/`.
5. Use TypeScript, Zod validation, and strict error handling.
6. Output code only when requested. Acknowledge constraints and state readiness for Phase 1.

📦 Phase 1: Project Setup & Architecture Skeleton
Initialize a production-ready monorepo structure:

- Backend: Node.js + Express + TypeScript + MongoDB (Mongoose)
- Web: Next.js 14 (App Router) + React + TypeScript + Tailwind CSS + shadcn/ui
- Shared: `packages/types/`, `packages/config/`, `packages/lib/`
  Configure: ESLint, Prettier, Husky pre-commit hooks, `.env` with Zod validation.
  Set Next.js to `lang="ar" dir="rtl"` by default. Disable locale routing. Configure Tailwind for RTL spacing and Arabic typography.
  Output: Complete folder tree, `package.json` scripts, `tsconfig.json`, `tailwind.config.ts`, and a `README.md` with setup/run commands. Confirm RTL & Arabic defaults are enforced at the root level.

🗃️ Phase 2: Database Schemas & Validation Layer
Design MongoDB schemas with Mongoose and matching Zod validation schemas for the API layer:

- User (role: individual/company, nafathId, roles: ['buyer','seller'], status, balance, subscriptionTier, createdAt)
- Car (ownerId, category: ['sedan_economy','sedan_small','sedan_medium','sedan_large','sedan_luxury','suv_4x4','sports_regular','sports_modified','heritage_10_20','classic_20_40','vintage_40plus','trucks_commercial'], specs, media[], inspectionReportUrl, accidentHistoryUrl, maintenanceInvoices[], modificationPermitUrl, mogenScore: 1-10, status: pending|approved|rejected|sold|auctioned)
- Auction (carId, type: '24h'|'3d'|'7d'|'14d'|'30d'|'60d', startPrice, currentPrice, currentHighestBidder, participantsCount, status, startTime, endTime, listingFee)
- Bid (auctionId, userId, amount, timestamp, type: manual|auto, maxAutoPrice)
- Transaction (type: listingFee|subscription|escrow|financingFee, amount, gatewayRef, bankTransferReceiptUrl, escrowStatus: held|released|disputed|refunded, status)
- Penalty (userId, auctionId, initialAmount: 1000, graceDeadline, discountApplied, paidAmount, status, appliedAt)
- Dispute (stage: 1-5, initiatorId, respondentId, carId, evidence[], ministryRef, arbitrationRuling, status, createdAt)
  Add performance indexes (auction status+endTime, user nafathId, car status+category). Output Mongoose models + Zod schemas. All error messages in Arabic.

🔐 Phase 3: Nafath SSO & Role Management
Implement Saudi Nafath SSO integration (OAuth2/OIDC simulation for dev, production-ready structure):

- Auth flow: Redirect to Nafath → Callback handler → Verify state/code → Exchange for token → Fetch user profile → Create/Update user in DB → Issue JWT (httpOnly, secure, SameSite=Strict)
- Role Management: Single account can toggle between `buyer` and `seller`. Company registration via Nafath Business profile (requires CR number).
- Middleware: `authMiddleware` (validate JWT), `roleMiddleware` (check buyer/seller/admin), `rateLimitMiddleware` (auth endpoints)
- Session: Store minimal session data in Redis or secure cookie. Auto-logout on Nafath token expiry.
  Output: Express auth routes, callback handler, JWT utils, middleware files, and Next.js auth helpers. Arabic UI labels only. No English fallbacks.

🚗 Phase 4: Car Listings & Mogen Quality Scoring
Build the car listing module with strict validation and auto-scoring:

- Upload Flow: Generate AWS S3/Cloudinary presigned URLs. Enforce limits: max 15 photos, max 2min video, 1 inspection PDF, 1 accident report, multiple maintenance invoices, 1 modification permit.
- Mogen Calculator: Auto-calculate on save: +1 photos, +1 video, +1 inspection, +1 accidents report, +1 maintenance, +1 permit. Scale to 10 if all present + metadata completeness. Store score in DB.
- Admin Review: `status: pending` until admin approves/rejects. On approve: broadcast notification to all registered users. On reject: send Arabic rejection reason.
- Time Restriction: Enforce upload window 09:00–17:00 Asia/Riyadh (configurable via env).
  Output: CRUD routes, presigned URL generator, Mogen scoring service, admin approval endpoints, and Zod schemas. Arabic validation messages & UI labels only.

🔨 Phase 5: Real-Time Auction Engine & Auto-Bidding
Develop the auction system with WebSocket real-time sync:

- Scheduling: Calculate start/end times in `Asia/Riyadh` timezone. Support types: 24h, 3d, 7d, 14d, 30d, 60d.
- Socket.io Rooms: Each auction gets a room. Emit: `priceUpdate`, `participantCount`, `bidHistory`, `auctionEnd`. Hide bidder identities from public; expose to admin.
- Auto-Bidding Engine: User sets `maxAutoPrice`. On new bid, system auto-places next increment (configurable, e.g., +100 SAR) until `maxAutoPrice` reached. Stop & notify. Allow manual resume/stop.
- VIP Early Access: Subscribers enter room 5 minutes before public start. Single-bid increment feature for VIPs only.
- Fee Logic: Inverse duration-fee mapping (config JSON: shorter auction = higher fee).
  Output: Socket event handlers, auto-bid service, auction state manager, increment rules, and real-time event types. Arabic notifications only.

💼 Phase 6: Direct Sales, Reverse Requests & Broker Mediation
Implement direct sale & reverse request workflows:

- Direct Sale: Seller sets target price. Buyers submit offers. Dedicated sales consultant dashboard mediates. Track negotiation states: `submitted → negotiating → accepted/rejected → expired`.
- Reverse Request: Buyers post wanted car specs. Dealers/sellers contact them. Platform takes fixed fee per request + % commission from dealer on deal closure.
- Commission Tracker: Log platform fee %, mediator ID, deal value, payout status.
- Availability: Open to Saudis, residents, and companies.
  Output: Offer submission routes, reverse request endpoints, broker mediation logic, commission calculator, and state transitions. Arabic UI/text only.

💳 Phase 7: Payments, Escrow & Biometric Contracts
Build payment & escrow flow with legal compliance:

- Gateway: For amounts <5000 SAR, integrate local payment adapter (Tap/MyFatoorah pattern). For >=5000 SAR, require bank transfer + receipt upload.
- Escrow Logic: `held → car delivered → buyer confirms → release`. Platform acts as trusted 3rd party. Log immutable hash of each state change.
- Digital Contract: Generate Arabic PDF with car details, price, parties, terms. Require biometric signature (face/fingerprint via WebAuthn or native bridge). Store signed hash.
- Receipt Handling: Admin verifies bank transfer → updates escrow status → triggers contract signing.
  Output: Payment adapter pattern, escrow state manager, contract generator (PDFLib/Playwright), receipt upload flow, and webhook handlers. All contracts & receipts in Arabic.

⚖️ Phase 8: Penalty Scheduler & Dispute Resolution

Implement penalty enforcement & 5-stage dispute workflow:

- Penalty Logic: Default on payment → 1000 SAR fine + 24h grace. Pay within 24h → 25% discount (pay 750). Fail 24h → +500 penalty. Pay within 3 days → 25% discount. After day 4 → account suspension, block trading, prevent new Nafath registrations. Auto-sync penalties with Nafath registry.
- Cron Scheduler: Runs every minute. Updates deadlines, applies discounts, suspends accounts, logs audit trail.
- Dispute Stages: 1. File complaint within 3 days of receipt → 2. Platform mediation (7 days) → 3. Escalate to Ministry of Commerce (penalty up to 20,000 SAR) → 4. Platform arbitration (semi-binding) → 5. Court claims.
- State Machine: Automated transitions with evidence upload, timeout handling, and manual admin override.
  Output: BullMQ/Redis cron scheduler, penalty service, dispute state machine, admin override endpoints. Arabic legal text & notifications only.

🛡️ Phase 9: Admin Dashboard & Reporting
Build the comprehensive admin panel:

- User Management: Search, verify, ban, role override, subscription management.
- Listing Approval Queue: Preview Mogen score, media, documents. Approve/reject with Arabic reason.
- Auction Monitor: Live status viewer, force stop/pause, adjust fees, view participant IDs.
- Financial Oversight: Escrow reconciliation, bank transfer verification, penalty collection tracking.
- BI Reports: Revenue breakdown, subscription stats, auction win rates, export CSV/PDF.
- Audit Trail: Immutable log of all admin actions, penalty applications, contract signers.
  Output: Admin routes, dashboard UI components (React), report generators, audit middleware. Arabic interface only. Zero English labels.

💰 المرحلة ١٠: التمويل والاقتراض
بناء نظام التمويل والاقتراض لسيارات السيارات:

- Bank Adapter: محاكاة تكامل البنوك السعودية (الإنماء، الراجحي، سامبا) - محاكاة واجهة برمجة تطبيقات للاستعلام والتقديم.
- Eligibility Engine: محاكاة التحقق من الدخل ونقاط الائتمان. حساب الحد الأقصى للتمويل بناءً على الراتب والالتزامات.
- Loan Calculator: حساب EMI (القسط الشهري)، خيارات المدة (12-60 شهر)، نسبة الفائدة الثابتة. عرض جميع الحسابات بالريال السعودي.
- Application Flow: حالة الطلب `submitted → under_review → documents_requested → approved → rejected`. رفض تلقائي بعد 7 أيام بدون استجابة.
- Admin Review Queue: مراجعة طلبات التمويل عالية القيمة (>50,000 ريال). طلب وثائق إضافية.
- Commission Tracker: تتبع عمولة المنصة من كل صفقة تمويل ناجحة.
  Output: Bank adapter pattern، eligibility service، loan calculator component، financing routes، Zod schemas. جميع الحسابات والنصوص بالعربية فقط.

📢 المرحلة ١١: نظام الإشعارات
بناء نظام إشعارات شامل (داخل التطبيق، البريد الإلكتروني، الرسائل النصية):

- Real-time Push: إشعارات Socket.io الآنية (تحديثات المزادات، تنبيهات المزايدة، انتهاء المزاد). غرف الإشعارات لكل مستخدم.
- Email Service: إعداد NodeMailer/SendGrid. قوالب بريد إلكتروني عربية مع مرفقات PDF (عقود، إيصالات، تفاصيل المزاد).
- SMS Gateway: محاكاة تكامل بوابة الرسائل النصية. إشعارات بالمزادات الجديدة، تذكير بموعد结束的 المزادات، تأكيدات الصفقة.
- User Preferences: لوحة تفضيلات الإشعارات (فتح/إغلاق: push، email، SMS). تصنيف الإشعارات حسب الأهمية.
- Admin Broadcast: أداة بث إشعارات جماعية لجميع المستخدمين أو مجموعات محددة.
- Notification Templates: قوالب موحدة لجميع أنواع الإشعارات (المزادات، المدفوعات، النزاعات، العقوبات، التمويل).
  Output: Socket.io notification service، email templates (Arabic HTML)، SMS adapter، notification preferences UI، admin broadcast tool. جميع الإشعارات والنصوص بالعربية فقط.

🧪 المرحلة ١٢: الاختبار والإنتاج
Implement production pipeline & observability:

- Testing: Unit/Integration with Vitest + Supertest (≥70% coverage on payments, auctions, penalties). E2E with Playwright/Cypress (RTL flows).
- Load Testing: k6 script for 5,000 concurrent WebSocket users + auction bid storms.
- CI/CD: GitHub Actions → lint → test → build → staging deploy → manual prod gate. Dockerize backend & web.
- Monitoring: Structured JSON logs (Winston), OpenTelemetry tracing, Prometheus/Grafana dashboards, PagerDuty alerts.
- Security: Helmet, CORS, rate limiting, dependency audit (npm audit/Snyk), secret rotation, audit log encryption.
  Output: Test suites, k6 script, GitHub Actions YAML, Dockerfile, docker-compose, monitoring config. All logs & alerts localized to Arabic where applicable.
