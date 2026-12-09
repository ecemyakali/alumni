# 🎓 Alumunity — Alumni Tracking System

[![Live Demo](https://img.shields.io/badge/Live_Demo-Render.com-0d9488?style=flat&logo=render&logoColor=white)](https://alumunity-nj2s.onrender.com)
[![Architecture](https://img.shields.io/badge/Architecture-MVC_Pattern-blueviolet?style=flat)](#-architecture-model-view-controller-mvc-pattern)
[![Data Design](https://img.shields.io/badge/Documentation-DDD_Specification-orange?style=flat)](./ddd.md)
[![Brand Identity](https://img.shields.io/badge/Brand-Guidelines_&_Identity-5e6ad2?style=flat)](./brand.md)
[![Design System](https://img.shields.io/badge/Design_System-Mintlify_&_Linear_Hybrid-10b981?style=flat)](./DESIGN.md)
[![Swagger](https://img.shields.io/badge/OpenAPI-3.0_Swagger-85EA2D?style=flat&logo=swagger&logoColor=black)](https://alumunity-nj2s.onrender.com/api/swagger)
[![Tests](https://img.shields.io/badge/Tests-292_Passing-brightgreen?style=flat)](./test/)

A modern, scalable, and secure **Alumni Tracking & Networking System** designed to bridge the gap between academic institutions and their graduates. This platform enables alumni to maintain up-to-date career profiles, fosters professional networking, and provides institutions with valuable insights into alumni outcomes and career trends.

---

## 🚀 Live Deployment

* **Live URL:** [https://alumunity-nj2s.onrender.com](https://alumunity-nj2s.onrender.com)
* **Interactive Swagger API Docs:** [https://alumunity-nj2s.onrender.com/api/swagger](https://alumunity-nj2s.onrender.com/api/swagger)
* **System Health Check:** [https://alumunity-nj2s.onrender.com/api/health](https://alumunity-nj2s.onrender.com/api/health)

> [!NOTE]
> This application is hosted on **Render.com** (Free Tier). If the service has been idle, the initial request may take **~30–50 seconds** to wake up before responding.

---

## 📑 Quick Navigation & Documentation Anchors

* 📚 **[Data Architecture & DDD Specification (`ddd.md`)](#-data-design--architecture-documentation-ddd)** · [Direct File Link (`ddd.md`)](./ddd.md)
* 🎨 **[Brand Guidelines & Identity Manual (`brand.md`)](#-brand-guidelines--identity-manual-brandmd)** · [Direct File Link (`brand.md`)](./brand.md)
* 📐 **[Master Design System & UI Specification (`DESIGN.md`)](#-master-design-system--ui-specification-designmd)** · [Direct File Link (`DESIGN.md`)](./DESIGN.md)
* 📖 **[API Documentation (Swagger UI)](#-api-documentation-swagger-ui)**
* 🛣️ **[API Endpoints Summary](#️-api-endpoints-summary)**
* 🔐 **[Authentication & Authorization Architecture](#-authentication--authorization-architecture)**
* 🔌 **[Project Layers (`Controller -> Service -> Provider`) & Out Services](#-project-layers-controller---service---provider--out-services)**
* 🏗️ **[Architecture: Model-View-Controller (MVC) Pattern](#-architecture-model-view-controller-mvc-pattern)**
* 🧪 **[Testing & Automated Verification](#-testing-strategy)**

---

## 📚 Data Design & Architecture Documentation (DDD)

A dedicated, comprehensive data architecture specification is maintained in **[`ddd.md`](./ddd.md)**:

👉 **[Read the Full Data Design Documentation (ddd.md)](./ddd.md)**

### Key Highlights Covered in `ddd.md`:
1. **Domain Entities & Information Schema:** Detailed attribute specifications, data types, constraints, defaults, and JSON representations for [`UserModel`](./src/models/userModel.js), [`AnnouncementModel`](./src/models/announcementModel.js), and `JobPostingModel`.
2. **Entity-Relationship Diagram (ERD):** Visualized entity models and structural relationships (`users`, `announcements`, `job_postings`).
3. **In-Memory Storage Architecture & Volatility Analysis:** Heap allocation characteristics, process lifecycle, and the architectural breakdown of **The Forgetting Test**.
4. **Model CRUD Contracts:** TypeScript-style method signatures and return contracts (`create`, `findAll`, `findById`, `findByEmail`, `findByCategory`, `findByCompany`, `findByType`, `update`, `delete`, `count`, `clear`).
5. **MVC Data Flow Lifecycles (Sequence Diagrams):** Visualized lifecycles for RESTful JSON API calls and Server-Side Rendered (SSR) HTML form submissions.
6. **Relational Database (PostgreSQL) Transition Blueprint:** Complete SQL DDL schemas (`CREATE TABLE users`, `CREATE TABLE announcements`, `CREATE TABLE job_postings`), B-Tree indexing, automated `updated_at` triggers, and Docker persistent volume (`postgres_data`) configuration.
7. **Validation, Sanitization & Data Integrity Rules:** Regex patterns, enum boundary checks, and HTTP error mappings.
8. **Data Query & Controller Action Matrix:** Quick lookup matrix mapping routes, controllers, and models.

---

## 🎨 Brand Guidelines & Identity Manual (`brand.md`)

A comprehensive brand identity manual, audience personas, voice & tone principles, logo architecture, and community governance standards are documented in **[`brand.md`](./brand.md)**:

👉 **[Read the Full Brand Guidelines & Identity Manual (brand.md)](./brand.md)**

### Key Highlights Covered in `brand.md`:
1. **Brand Mission & Core Values:** Bridging academic excellence with lifelong career acceleration through high-trust community engagement.
2. **Target Audience & Persona Matrix:** Tailored journeys for Senior Leaders/Recruiters, Recent Graduates, Academic Faculty, and Corporate Partners.
3. **Voice, Tone & Messaging:** Direct, authoritative, and action-oriented copywriting that rejects academic bureaucracy in favor of software velocity.
4. **Logo & Wordmark Architecture:** Primary brandmark lockup (`🎓 Alumni Tracking System`), minimum clearspace, and monochrome/dark variants.
5. **Color Symbolism & Philosophy:** Crisp white canvas (Mintlify clarity), deep ink typography (`#090a0f`), craft lavender accent (`#5e6ad2`), and verified mint (`#10b981`).
6. **Geometric Consistency:** Full pill buttons (`rounded.pill`) for friendly modern touchpoints; disciplined `12px/16px` rounded content cards.

---

## 📐 Master Design System & UI Specification (`DESIGN.md`)

A disciplined, high-craft design system synthesizing the airy readability of **Mintlify** and the structural precision Bento grid hierarchy of **Linear** is documented in **[`DESIGN.md`](./DESIGN.md)**:

👉 **[Read the Full Master Design System Specification (DESIGN.md)](./DESIGN.md)**

### Key Highlights Covered in `DESIGN.md`:
1. **Airy White Canvas & 1px Hairlines:** Pure white canvas (`#ffffff`) paired with sharp 1px hairline borders (`#e2e8f0`) establishing clear structure without heavy shadows.
2. **Four-Tier Visual Hierarchy on Homepage:**
   - **Katman 1 (Hero — Dominant Section):** Mintlify spaciousness, announcement badge pill, 72px bold display headline with tight letter-spacing (`-2.5px`), black pill primary CTA, and hairline secondary action button.
   - **Katman 2 (Asymmetric Bento Showcase — Linear Style):** 2/3 left featured event anchor (*Annual Global Alumni Tech Summit 2026* with live pulse badge) + 1/3 right telemetry metric stack (*Verified Alumni*, *Active Career Listings*, *Placement Rate*).
   - **Katman 3 (Curated Directory & Career Grid):** 3-column clean cards highlighting verified alumni profiles and active career listings.
   - **Katman 4 (Recent Announcements — Compact List):** Linear changelog-style horizontal rows with 1px hairline dividers that provide dense information scanning without competing with the cards above.
3. **Pill-Shaped Action Controls:** Consistent `9999px` full-pill geometry for all primary and secondary buttons, badge pills, and filter tabs.
4. **Typographic Pairing:** High-contrast `Inter` for display and UI prose; `Geist Mono / SF Mono` for metrics, IDs, dates, and salary ranges.
5. **Complete CSS Design Tokens:** Production-ready CSS `:root` variables available across Express.js server-rendered views.
4. **Rounded Display Typography:** Display headlines set at weight 500 with negative letter-spacing (`-1px` to `-2.5px`), paired with Inter for high-density tabular and form UI.
5. **Generous Border Radius Scale:** `{rounded.md}` (12px) for buttons/inputs, `{rounded.lg}` (16px) for cards, and `{rounded.xl}` (24px) for feature cards.
6. **Strict Section Rhythm:** 96px (`{spacing.section}`) vertical rhythm between major page bands.
7. **Ready-to-Use CSS Tokens:** Complete CSS `:root` variable stylesheet ready for Express.js views.

---

## 📖 API Documentation (Swagger UI)

Interactive Swagger UI documentation is available for inspecting all endpoints, request/response models, and testing live API calls directly from your web browser:

* **Interactive Swagger UI:** [http://localhost:5000/api/swagger/](http://localhost:5000/api/swagger/) *(or [http://localhost:3000/api/swagger/](http://localhost:3000/api/swagger/))*
* **Alternative Docs URL:** [http://localhost:5000/api/docs/](http://localhost:5000/api/docs/)
* **OpenAPI 3.0 JSON Spec:** [http://localhost:5000/api/swagger.json](http://localhost:5000/api/swagger.json)

> [!IMPORTANT]
> **API Documentation Rule:** Whenever a new route is created or modified in the project, it must always be registered and documented in the Swagger specification (`src/config/swagger.js`) and listed in this documentation.

---

## 🛣️ API Endpoints Summary

### 🌐 RESTful API Endpoints (`.../api/...`)
| Method | Endpoint | Description | Request Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/api/swagger` | Interactive Swagger UI API documentation | - |
| **GET** | `/api/swagger.json` | OpenAPI 3.0 specification in JSON format | - |
| **GET** | `/api/health` | System health check (status, uptime, timestamp) | - |
| **GET** | `/api/users` | List all users as JSON | - |
| **POST** | `/api/users` | Create a new user (JSON API) | Form (`x-www-form-urlencoded`) or JSON |
| **GET** | `/api/users/:id` | Get single user details by numeric ID | - |
| **PUT** | `/api/users/:id` | Update all or multiple user details (API) | Form (`x-www-form-urlencoded`) or JSON |
| **PATCH**| `/api/users/:id` | Partially update user fields (API) | JSON or Form |
| **DELETE**| `/api/users/:id`| Remove a user from storage (API) | - |
| **GET** | `/api/announcements` | List all announcements as JSON | - |
| **POST** | `/api/announcements` | Publish new announcement (JSON API) | JSON |
| **GET** | `/api/announcements/:id` | Get single announcement by ID | - |
| **PUT** | `/api/announcements/:id` | Update announcement by ID (API) | JSON |
| **DELETE**| `/api/announcements/:id`| Delete announcement by ID (API) | - |
| **GET** | `/api/job-postings` | List all career opportunities as JSON (optional `?company=` and `?type=`) | - |
| **POST** | `/api/job-postings` | Create a new job posting (JSON API) | JSON |
| **GET** | `/api/job-postings/:id` | Get single job posting details by ID | - |
| **PUT/PATCH**| `/api/job-postings/:id`| Update job posting details by ID (API) | JSON |
| **DELETE**| `/api/job-postings/:id`| Delete job posting by ID (API) | - |
| **GET** | `/api/applications` | List all job applications as JSON (optional `?userId=` and `?jobPostingId=`) | - |
| **POST** | `/api/applications` | Submit new job application (JSON API) | JSON |
| **GET** | `/api/applications/:id` | Get single job application details by ID | - |
| **PUT/PATCH**| `/api/applications/:id`| Update job application details by ID (API) | JSON |
| **DELETE**| `/api/applications/:id`| Delete job application by ID (API) | - |

### 🖥️ Web / Application Endpoints (Dedicated View Layers)

#### 🔐 Member Registration & Authentication (`AuthController` & `ApiAuthController`)
| Method | Endpoint | Description | Layer / Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/register` | **Registration View:** Mintlify Aurora styled registration page with real-time validation | HTML View |
| **POST** | `/register` | **Account Creation:** Form submission, server validation, bcrypt hashing, non-admin role assignment | HTML View / 201 Success View |
| **GET** | `/login` | **Sign-In View:** Account login portal matching design system with status alerts | HTML View |
| **POST** | `/login` | **Sign-In Action:** Credential verification, 24h session token issuance, HttpOnly cookie setting | 302 Redirect / HTML View |
| **GET** | `/logout` | **Sign-Out Action:** Destroys active session, clears HttpOnly cookie, redirects to login | 302 Redirect |
| **POST** | `/logout` | **Sign-Out Action:** Form-action logout handler | 302 Redirect |
| **POST** | `/api/auth/register` | **REST Registration:** JSON account creation with bcrypt password hashing | JSON (`201 Created` / `400` / `409`) |
| **POST** | `/api/auth/login` | **REST Authentication:** JSON credential verification and session token issuance | JSON (`200 OK` / `401 Unauthorized`) |
| **POST** | `/api/auth/logout` | **REST Sign-Out:** Revokes session token and clears cookie | JSON (`200 OK`) |
| **GET** | `/api/auth/me` | **REST Identity:** Returns profile of authenticated session or Bearer token | JSON (`200 OK` / `401 Unauthorized`) |

#### 👤 User Profile, Dashboard & Preferences (`ProfileController` ➡️ `.../profile`)
| Method | Endpoint | Description | Layer / Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/profile` | **Profile Dashboard:** Authenticated alumni dashboard displaying bento metrics, profile info, networking preferences, and security forms | HTML View (`200 OK` / `302 Redirect`) |
| **GET** | `/dashboard` | **Dashboard Alias:** Quick access alias for `/profile` | HTML View (`200 OK` / `302 Redirect`) |
| **POST** | `/profile/update` | **Update Profile:** Form submission to update name, education, current role, company, location, bio, and LinkedIn | 302 Redirect / HTML View |
| **POST** | `/profile/preferences` | **Update Preferences:** Toggle student mentorship availability, recruiter job inquiries, directory visibility, and contact channel | 302 Redirect / HTML View |
| **POST** | `/profile/password` | **Update Password:** Change account password with current password verification and bcrypt hashing | 302 Redirect / HTML View |
| **GET** | `/api/profile` | **REST Profile:** Retrieve profile of currently authenticated user | JSON (`200 OK` / `401 Unauthorized`) |
| **PUT/PATCH** | `/api/profile` | **REST Update Profile:** Update profile fields and networking preferences | JSON (`200 OK` / `400` / `401` / `409`) |
| **PUT** | `/api/profile/password` | **REST Change Password:** Update password via JSON payload | JSON (`200 OK` / `400` / `401`) |

#### 🛡️ Administration & User Management (`AdminController` ➡️ `.../admin`)
| Method | Endpoint | Description | Layer / Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/admin` | **Admin Dashboard:** Role-protected control center with multi-field search and status/role filtering (requires `admin` role) | HTML View (`200 OK` / `401` / `403`) |
| **GET** | `/admin/users/:id/edit` | **Edit User Form:** Pre-filled profile and role/status edit form view | HTML View (`200 OK` / `401` / `403` / `404`) |
| **POST** | `/admin/users/:id/update` | **Update User Action:** Submit profile edits with last-admin demotion/deactivation invariant protection | 302 Redirect / HTML View (`302` / `400` / `422`) |
| **POST** | `/admin/users/:id/role` | **Assign Role (Web):** Inline form action to update user role with last-admin invariant check | 302 Redirect / HTML View |
| **POST** | `/admin/users/:id/status` | **Assign Status (Web):** Inline form action to update status (ACTIVE, INACTIVE, SUSPENDED) | 302 Redirect / HTML View |
| **POST** | `/admin/users/:id/delete` | **Delete User Action:** Permanently remove user; last active admin deletion strictly prevented | 302 Redirect / HTML View (`302` / `422`) |
| **PATCH** | `/api/users/:id/role` | **Assign Role (API):** Protected RESTful endpoint for role mutation (`admin` required) | JSON (`200 OK` / `400` / `403` / `422`) |
| **PATCH** | `/api/users/:id/status` | **Assign Status (API):** Protected RESTful endpoint for status mutation (`admin` required) | JSON (`200 OK` / `400` / `403` / `422`) |

> [!NOTE]
> ### 🛡️ Administrator Setup, Roles & Default Credentials
> The Alumni Tracking System features a strict Role-Based Access Control (RBAC) architecture. Only accounts with the `admin` role can access the `/admin` control center.
> 
> **Default Seeded Administrator Accounts:**
> | Full Name | Email | Password | Role | Status | Description |
> | :--- | :--- | :--- | :--- | :--- | :--- |
> | **Ece Yakali** | `ece@example.com` | `AdminPass123!` | `admin` | `ACTIVE` | Primary Platform Architect & Administrator |
> | **System Administrator** | `admin@alumni.edu` | `AdminPass123!` | `admin` | `ACTIVE` | University Alumni Office Superuser |
> 
> **Admin Setup & CLI Utilities:**
> * `npm run seed:admin` — Provisions the default administrator accounts in PostgreSQL and in-memory stores.
> * `npm run admin:make <email>` — Promotes any registered user to the `admin` role (e.g. `npm run admin:make ece@example.com`).
> 
> **Domain Invariant Protection:**
> The system strictly enforces the domain invariant that **the last active administrator cannot be demoted, deactivated, or deleted**. Any attempt returns HTTP 422 Unprocessable Entity or an informative error banner.

> [!TIP]
> ### 🧭 Dynamic Role-Based Navigation Architecture
> The top sticky frosted-glass navigation bar dynamically changes its presentation and actionable items according to the user's authentication state and role:
> * **Unauthenticated Visitor:**
>   - Public Links: Home (`/main`), Alumni Directory (`/users`), Career Opportunities (`/job-postings`), Announcements (`/announcements`), Application Tracking (`/applications`), Swagger UI (`/api/swagger`), System Health (`/api/health`)
>   - Action Controls: `Log In` link and `Register` CTA button
> * **Authenticated User (`alumni`, `student`, `faculty`, `guest`):**
>   - Public Links + `👤 My Profile` (`/profile`) in the main navigation menu
>   - Action Controls: User identity badge with role color-coding linking to `/profile` + `Log Out` button
> * **Administrator (`admin`):**
>   - Public Links + `👤 My Profile` (`/profile`) + `🛡️ Admin Panel` (`/admin`) highlighted in royal blue
>   - Action Controls: Admin identity badge linking to `/profile` + `Log Out` button



#### 👥 Users Management (`UserController` ➡️ `.../users`)
| Method | Endpoint | Description | Layer / Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/users` | **READ ALL:** Users directory table & embedded create form | HTML View / JSON |
| **POST** | `/users` | **CREATE:** Registration form submit & confirmation view | HTML View / JSON |
| **GET** | `/users/:id` | **READ ONE:** Individual user profile detail card | HTML View / JSON |
| **GET** | `/users/:id/edit` | **UPDATE (Form):** Pre-filled Edit User form view | HTML View |
| **POST** | `/users/:id/update`| **UPDATE (Action):** Submit form edits & render updated view | HTML View / JSON |
| **PUT** | `/users/:id` | **UPDATE (REST):** Full update user details by ID | JSON / HTML View |
| **PATCH**| `/users/:id` | **UPDATE (REST):** Partial update user details by ID | JSON / HTML View |
| **POST** | `/users/:id/delete`| **DELETE (Action):** Form delete submit & render directory view | HTML View / JSON |
| **DELETE**| `/users/:id`| **DELETE (REST):** Delete user by ID | JSON / HTML View |

#### 📢 Announcements Board (`AnnouncementController` ➡️ `.../announcements`)
| Method | Endpoint | Description | Layer / Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/announcements` | **READ ALL:** Announcements board & publishing form | HTML View / JSON |
| **POST** | `/announcements` | **CREATE:** Publish announcement form submit & feedback view | HTML View / JSON |
| **GET** | `/announcements/:id` | **READ ONE:** Full announcement detail view card | HTML View / JSON |
| **GET** | `/announcements/:id/edit` | **UPDATE (Form):** Pre-filled Edit Announcement form view | HTML View |
| **POST** | `/announcements/:id/update`| **UPDATE (Action):** Submit edits & render updated view | HTML View / JSON |
| **PUT** | `/announcements/:id` | **UPDATE (REST):** Full update announcement details | JSON / HTML View |
| **PATCH**| `/announcements/:id` | **UPDATE (REST):** Partial update announcement details | JSON / HTML View |
| **POST** | `/announcements/:id/delete`| **DELETE (Action):** Form delete submit & render board view | HTML View / JSON |
| **DELETE**| `/announcements/:id`| **DELETE (REST):** Delete announcement by ID | JSON / HTML View |

#### 💼 Career Opportunities Board (`JobPostingController` ➡️ `.../job-postings`)
| Method | Endpoint | Description | Layer / Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/job-postings` | **READ ALL:** Career board & job submission form | HTML View / JSON |
| **POST** | `/job-postings` | **CREATE:** Post career opportunity & feedback view | HTML View / JSON |
| **GET** | `/job-postings/:id` | **READ ONE:** Detailed career opportunity card | HTML View / JSON |
| **GET** | `/job-postings/:id/edit` | **UPDATE (Form):** Pre-filled Edit Job form view | HTML View |
| **POST** | `/job-postings/:id/update`| **UPDATE (Action):** Submit edits & render updated view | HTML View / JSON |
| **PUT** | `/job-postings/:id` | **UPDATE (REST):** Full update job opportunity details | JSON / HTML View |
| **PATCH**| `/job-postings/:id` | **UPDATE (REST):** Partial update job opportunity details | JSON / HTML View |
| **POST** | `/job-postings/:id/delete`| **DELETE (Action):** Form delete submit & render board view | HTML View / JSON |
| **DELETE**| `/job-postings/:id`| **DELETE (REST):** Delete job opportunity by ID | JSON / HTML View |

#### 📝 Job Applications Management (`ApplicationController` ➡️ `.../applications`)
| Method | Endpoint | Description | Layer / Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/applications` | **READ ALL:** Applications table & submission form | HTML View / JSON |
| **POST** | `/applications` | **CREATE:** Submit application form & feedback view | HTML View / JSON |
| **GET** | `/applications/:id` | **READ ONE:** Detailed application card | HTML View / JSON |
| **GET** | `/applications/:id/edit`| **UPDATE (Form):** Pre-filled Edit Application form view | HTML View |
| **POST** | `/applications/:id/update`| **UPDATE (Action):** Submit edits & render updated view | HTML View / JSON |
| **PUT** | `/applications/:id` | **UPDATE (REST):** Full update application details | JSON / HTML View |
| **PATCH**| `/applications/:id` | **UPDATE (REST):** Partial update application details | JSON / HTML View |
| **POST** | `/applications/:id/delete`| **DELETE (Action):** Form delete submit & render list view | HTML View / JSON |
| **DELETE**| `/applications/:id`| **DELETE (REST):** Delete application by ID | JSON / HTML View |

#### 🛡️ Error & Guardian Endpoints
| Method | Endpoint | Description | Layer / Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/404` | **Generic 404:** Branded Page Not Found view with reason & navigation shortcuts | HTML View / JSON |

### 📋 Whiteboard Classroom Routes
| Method | Endpoint | Description | Request Format |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Root endpoint (`ok` or `temporary one main page` in browser) | - |
| **GET** | `/hello` | Basic greeting (`Hello, World!`) | - |
| **GET** | `/hello/:name` | Dynamic personalized greeting (`Hello, {Name}!`) | - |
| **GET** | `/sum/:n1/:n2` | Calculates the sum of two numbers | - |
| **GET** | `/about` | Temporary about page (`temp. about page`) | - |
| **GET** | `/alumni` | Alumni base status route (`ok`) | - |

---

## 🔐 Authentication & Authorization Architecture

The Alumni Tracking System incorporates an enterprise-grade security, session management, and **Role-Based Access Control (RBAC)** architecture engineered with security-first design patterns.

```mermaid
flowchart TD
    subgraph Client ["Client Browser / Mobile App"]
        Req["HTTP Request (/profile, /admin)"]
        Credentials["Login Credentials (Email + Password)"]
    end

    subgraph AuthPipeline ["Authentication Pipeline (Middlewares)"]
        Attach["attachUser Middleware<br>Extracts Session Token (Cookie or Bearer)"]
        Guard{"requireAuth Guard"}
        RoleGuard{"requireAdmin / requireRole Guard"}
    end

    subgraph Controllers ["Controllers & Domain Layer"]
        LoginHandler["AuthController.handleLogin<br>bcrypt.compare -> sessionManager.createSession"]
        AdminDashboard["AdminController.renderDashboard"]
        UserProfile["ProfileController.renderProfile"]
        ForbiddenView["403 Forbidden Error View (forbiddenView.js)"]
    end

    Credentials --> LoginHandler
    LoginHandler -->|Sets alumni_session HttpOnly Cookie| Client
    Req --> Attach
    Attach --> Guard
    Guard -- Unauthenticated (HTML) --> RedirectLogin["302 Redirect to /login?redirect=..."]
    Guard -- Unauthenticated (API) --> JSON401["401 Unauthorized JSON"]
    Guard -- Authenticated --> RoleGuard
    RoleGuard -- Role Mismatch --> ForbiddenView
    RoleGuard -- Authorized Admin --> AdminDashboard
    RoleGuard -- Authorized Member --> UserProfile
```

### 1. 🔄 Authentication Flow & Lifecycle
1. **User Registration (`GET /register`, `POST /register`, `POST /api/auth/register`):**
   - Client-side real-time validation paired with strict server-side validation (Full Name, valid Email, minimum 8-character Password).
   - Password is cryptographically salted and hashed using `bcryptjs` with cost factor 10.
   - Newly registered users are assigned a safe non-admin default role (`alumni` or `student`).
   - Prevents registration privilege escalation (the `admin` role cannot be requested during registration).
2. **User Login (`GET /login`, `POST /login`, `POST /api/auth/login`):**
   - Validates candidate credentials against stored `passwordHash` via `authUtils.comparePassword`.
   - On successful verification, generates a 24-hour cryptographically secure random session token.
   - Web responses set a secure, `HttpOnly`, `SameSite=Lax` session cookie (`alumni_session`).
   - RESTful API responses return the session token alongside user entity details for `Authorization: Bearer <token>` consumption.
3. **Session Management (`src/utils/sessionManager.js`):**
   - High-throughput in-memory session registry with automated TTL expiration tracking.
   - Sliding expiration capability and immediate invalidation of orphaned sessions upon user deletion.
4. **User Logout (`GET /logout`, `POST /logout`, `POST /api/auth/logout`):**
   - Destroys active session entry in `sessionManager`.
   - Clears `alumni_session` cookie and redirects web clients to `/login?logout=success` or returns `200 OK` JSON.

---

### 2. 👥 User Roles & Permission Matrix (RBAC)

The system enforces 5 distinct system roles across all resources:

| Role | Purpose & Target Audience | Directory & Opportunities | Self Profile (`/profile`) | Role Management | Admin Panel (`/admin`) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`admin`** | Platform Superusers & University Alumni Officers | ✅ Read & Manage | ✅ Full Access | ✅ Assign & Update | ✅ Full Control |
| **`alumni`** | Verified University Graduates | ✅ Read & Apply | ✅ Full Access | ❌ None | ❌ Blocked (403) |
| **`student`** | Current Undergraduate / Graduate Students | ✅ Read & Apply | ✅ Full Access | ❌ None | ❌ Blocked (403) |
| **`faculty`** | University Academic & Administrative Staff | ✅ Read & Post | ✅ Full Access | ❌ None | ❌ Blocked (403) |
| **`guest`** | Unverified / Public Prospective Visitors | ✅ Read Only | ❌ None | ❌ None | ❌ Blocked (403) |

---

### 3. 🛡️ Route Protection & Middleware Hierarchy

Security is applied declaratively using modular middlewares defined in [`src/middlewares/authMiddleware.js`](./src/middlewares/authMiddleware.js):

* **`attachUser` (Global):**
  - Runs on every incoming request.
  - Inspects both `Cookie: alumni_session=<token>` and `Authorization: Bearer <token>` headers.
  - Binds the authenticated user entity to `req.user` and `res.locals.currentUser`.
* **`requireAuth` (Route Guard):**
  - Guards authenticated endpoints (`/profile`, `/dashboard`, `/admin`, `/api/profile`, etc.).
  - Web browser requests are gracefully redirected: `302 Found` ➡️ `/login?redirect=<target_url>`.
  - API consumers receive standard `401 Unauthorized` JSON responses.
* **`requireRole(...allowedRoles)` (Role Boundary Guard):**
  - Verifies that `req.user.role` is among the permitted roles.
  - Unauthorized roles visiting web pages receive a branded `403 Forbidden Access Denied` view ([`src/views/forbiddenView.js`](./src/views/forbiddenView.js)).
  - API requests receive `403 Forbidden` JSON with explicit error reasons.
* **`requireAdmin` (Shortcut):**
  - Syntactic sugar for `requireRole('admin')`.

---

### 4. 🎛️ Admin Control Center Access & Domain Invariant Protection

#### How to Access the Admin Panel:
1. Navigate to [`http://localhost:5000/login`](http://localhost:5000/login).
2. Sign in with the seeded administrator credentials:
   - **User:** `Ece Yakali`
   - **Email:** `ece@example.com`
   - **Password:** `AdminPass123!`
   *(Alternative: `admin@alumni.edu` / `AdminPass123!`)*
3. Once authenticated, click the royal-blue **`🛡️ Admin Panel`** link in the top navigation bar, or navigate directly to [`http://localhost:5000/admin`](http://localhost:5000/admin).
4. Direct access by unauthorized roles (`alumni`, `student`, `guest`) will be intercepted and rendered as `403 Forbidden`.

#### Domain Invariant: Last Active Administrator Protection
> [!CAUTION]
> The platform strictly enforces the domain invariant that **the last active administrator cannot be deleted, demoted, or deactivated** (`userModel.countAdmins() <= 1`).
> - Attempting to demote the sole active admin via web or API returns `HTTP 422 Unprocessable Entity`.
> - Attempting to delete the sole active admin returns `HTTP 422 Unprocessable Entity` with an alert banner.

---

### 5. ⚙️ Environment Variables & Operational Commands

#### Configuration Variables (`.env`):
| Variable | Default Value | Description |
| :--- | :--- | :--- |
| `PORT` | `5000` | HTTP listening port for Express server |
| `ADMIN_PASSWORD` | `AdminPass123!` | Initial password for seeded administrators |
| `SESSION_SECRET` | `alumni_dev_secret_key` | Secret key used for signing session identifiers |
| `DATABASE_URL` | `postgresql://alumni_user:alumni_password@localhost:5432/alumni_db` | Relational database connection pool string |

#### Administrative CLI Commands:
```bash
# Provision default administrator accounts (Ece Yakali & System Administrator)
npm run seed:admin

# Promote any registered user to administrator by email
npm run admin:make ece@example.com

# Seed database with sample alumni, announcements, and job postings
npm run seed

# Execute the complete automated verification test suite (274 tests)
npm test
```

---

## 🔌 Project Layers (`Controller -> Service -> Provider`) & Out Services

In addition to the core MVC layers for local database CRUD, all **external (outbound) service integrations** strictly follow the decoupled **`Controller -> Service -> Provider`** layered architecture. This ensures HTTP controllers never talk directly to third-party SDKs/APIs, business templates and domain rules live in Services, and vendor-specific transport logic is isolated inside swappable Providers.

```mermaid
flowchart LR
    Client["Browser UI / REST Client"] --> Route["Express Route + RBAC Middleware"]
    Route --> Controller["Controller Layer\n(adminController, authController, aiController)"]
    Controller --> Service["Service Layer\n(mailService, aiService)"]
    Service --> Provider["Provider Layer\n(mailtrapProvider, aiProvider)"]
    Provider --> Mailtrap["External: Mailtrap SMTP\n(mailtrap.io)"]
    Provider --> Gemini["External: Google Gemini API\n(generativelanguage.googleapis.com)"]
```

### 1. Architectural Layer Responsibilities

| Layer | Directory | Responsibility | Concrete Modules |
| :--- | :--- | :--- | :--- |
| **Routes & Middlewares** | `src/routes/`, `src/middlewares/` | HTTP routing, session hydration (`attachUser`), authentication (`requireAuth`), and role enforcement (`requireAdmin`). | `authRoutes.js`, `adminRoutes.js`, `aiRoutes.js`, `apiAuthRoutes.js` |
| **Controller Layer** | `src/controllers/` | Parses HTTP request params/bodies, validates inputs, invokes Service methods, and returns HTML views, redirects, or JSON responses. | `authController.js`, `apiAuthController.js`, `adminController.js`, `aiController.js` |
| **Service Layer** | `src/services/` | Encapsulates business logic, domain-specific templates/prompts, validation, audit logging, and coordinates calls to Providers. | `mailService.js`, `aiService.js` |
| **Provider Layer** | `src/providers/` | Encapsulates low-level third-party SDK/HTTP/SMTP transport configuration from `.env`, connection verification, and graceful sandbox fallbacks. | `mailtrapProvider.js`, `aiProvider.js` |
| **Models & Views** | `src/models/`, `src/views/` | Data persistence (PostgreSQL + in-memory fallback) and Mintlify Aurora SSR HTML views. | `userModel.js`, `adminView.js`, `authView.js`, `profileView.js` |

---

### 2. Out Service #1 — Mailing / Mailtrap (`mailtrap.io`)

Outgoing transactional and diagnostic emails are delivered through **Mailtrap** via Nodemailer SMTP:

* **Flow:** `AuthController` / `AdminController` → `src/services/mailService.js` → `src/providers/mailtrapProvider.js` → `sandbox.smtp.mailtrap.io:2525`
* **Automatic Auth Email Triggers:**
  1. **User Registration (`POST /register`, `POST /api/auth/register`):** Automatically creates a single-use verification token (`src/utils/tokenManager.js`) and dispatches a branded **Welcome & Verification Email** with a direct `/verify-email?token=...` link.
  2. **Password Reset (`POST /forgot-password`, `POST /api/auth/forgot-password`):** Generates a 30-minute expiring **6-digit reset code** and **direct `/reset-password?token=...` link**, dispatching a branded security email. Users complete the reset at `POST /reset-password` or `POST /api/auth/reset-password`.
* **Admin Panel Mail Test Feature:**
  * Available inside `/admin` under **✉️ Mailtrap Integration & Mail Test**.
  * Admins can send custom diagnostic emails (`POST /admin/mail/test` or `POST /api/admin/mail/test`) and inspect live SMTP status and recent delivery logs (`GET /api/admin/mail/status`).
* **Environment Variables (`.env`):**
  ```env
  MAIL_PROVIDER=mailtrap
  MAILTRAP_HOST=sandbox.smtp.mailtrap.io
  MAILTRAP_PORT=2525
  MAILTRAP_USER=your_mailtrap_username
  MAILTRAP_PASS=your_mailtrap_password
  MAIL_FROM_NAME="Alumni Tracking System"
  MAIL_FROM_EMAIL=no-reply@alumni-tracking.edu
  APP_URL=http://localhost:5000
  ```

---

### 3. Out Service #2 — AI Career & Content Assistant (Google Gemini API)

The platform integrates **Google Gemini** via its REST API (`generateContent`) for intelligent alumni biography crafting, career coaching, and institutional announcement drafting:

* **Flow:** `AiController` (`src/controllers/aiController.js`) → `AiService` (`src/services/aiService.js`) → `AiProvider` (`src/providers/aiProvider.js`) → Google Gemini API
* **Working UI Triggers & Endpoints:**
  * **Profile Dashboard (`/profile` → `POST /profile/ai/bio`):** Authenticated alumni choose a writing tone (`Professional`, `Executive`, or `Mentorship-Focused`) and click **✨ Generate Alumni Bio** to generate and optionally auto-save a polished biography.
  * **Admin Panel (`/admin` → `POST /admin/ai/announcement-draft`):** Administrators enter a topic and target audience to generate ready-to-publish institutional announcement drafts.
  * **REST API Endpoints:**
    * `POST /api/ai/bio` (`requireAuth`) — Generates a tailored alumni bio as JSON.
    * `POST /api/ai/career-advice` (`requireAuth`) — Generates 3 actionable career recommendations based on `targetGoal`.
    * `GET /api/ai/status` (`requireAdmin`) — Returns AI provider configuration mode (`live-api` vs `sandbox-fallback`) and recent usage logs.
* **Environment Variables (`.env`):**
  ```env
  AI_PROVIDER=gemini
  GEMINI_API_KEY=your_gemini_api_key
  GEMINI_MODEL=gemini-2.0-flash
  GEMINI_API_URL=https://generativelanguage.googleapis.com/v1beta/models
  ```

> [!TIP]
> **Graceful Sandbox Fallback:** Both `MailtrapProvider` and `AiProvider` automatically detect when API/SMTP credentials are omitted (or when `NODE_ENV=test`) and operate in a deterministic sandbox fallback mode—keeping local development and automated CI tests 100% reliable with zero external network flakiness.

---

## 🛠️ Tech Stack

| Domain | Technology | Description |
| :--- | :--- | :--- |
| **Backend** | **Node.js** & **Express.js** | High-performance, asynchronous RESTful API architecture |
| **Documentation** | **Swagger / OpenAPI 3.0** | Interactive API exploration and testing interface (`swagger-ui-express`) |
| **Database** | **PostgreSQL** | Reliable, ACID-compliant relational database management system |
| **Containerization** | **Docker** & **Docker Compose** | Isolated micro-environments for development and production deployment |
| **API Testing** | **Postman** & **Newman** | Comprehensive test suites and collection automation |
| **Version Control & CI/CD** | **Git** & **GitHub** | Source control, collaborative workflows, and automated pipelines |

---

## 🏛️ Architecture: Model-View-Controller (MVC) Pattern

The **Alumni Tracking System** is engineered using the industry-standard **Model-View-Controller (MVC)** architectural design pattern. This pattern establishes a clean **Separation of Concerns (SoC)** by decoupling data persistence, application processing logic, and presentation interfaces into distinct, specialized layers.

```mermaid
graph TD
  subgraph Client["Client Tier"]
    Browser["Web Browser / Client App"]
    Postman["Postman / Newman Test Suites"]
    SwaggerUI["Swagger UI (/api/swagger)"]
  end

  subgraph Server["Express.js Server (Node.js)"]
    subgraph RouterLayer["Routing & Dispatching Layer (src/routes/)"]
      App["src/app.js (Middleware & Router Assembler)"]
      MasterRouter["src/routes/index.js (Central Aggregator)"]
      UserRoutes["userRoutes.js & apiUserRoutes.js"]
      AnnouncementRoutes["announcementRoutes.js & apiAnnouncementRoutes.js"]
      HealthRoutes["healthRoutes.js"]
      WhiteboardRoutes["whiteboardRoutes.js"]
    end

    subgraph ControllerLayer["Controller Layer (src/controllers/)"]
      UserController["UserController & ApiUserController"]
      AnnouncementController["AnnouncementController & ApiAnnouncementController"]
      HealthController["healthController.js"]
      WhiteboardController["whiteboardController.js"]
    end

    subgraph ModelLayer["Model Layer (src/models/ & docker/)"]
      UserModel["userModel.js (In-Memory Entity Manager)"]
      AnnouncementModel["announcementModel.js (In-Memory Entity Manager)"]
      PostgresDB[("PostgreSQL Database / docker/init.sql")]
    end

    subgraph ViewLayer["View & Presentation Layer (src/views/)"]
      UserView["userView.js (Web HTML)"]
      AnnouncementView["announcementView.js (Web HTML)"]
      JSONView["JSON Response Payloads (res.json)"]
      SwaggerView["Interactive Swagger UI Documentation"]
    end
  end

  Browser -->|HTTP Request| App
  Postman -->|HTTP Request| App
  SwaggerUI -->|HTTP Request| App

  App --> MasterRouter
  MasterRouter --> UserRoutes
  MasterRouter --> AnnouncementRoutes
  MasterRouter --> HealthRoutes
  MasterRouter --> WhiteboardRoutes

  UserRoutes --> UserController
  AnnouncementRoutes --> AnnouncementController
  HealthRoutes --> HealthController
  WhiteboardRoutes --> WhiteboardController

  UserController -->|Query / Mutate Entity| UserModel
  AnnouncementController -->|Query / Mutate Entity| AnnouncementModel
  UserModel -.->|Persistent Storage / Seeds| PostgresDB

  UserController -->|Format Web / API Response| UserView
  UserController -->|Format API Response| JSONView
  AnnouncementController -->|Format Web / API Response| AnnouncementView
  AnnouncementController -->|Format API Response| JSONView
  HealthController -->|Format Response| JSONView
  WhiteboardController -->|Format HTML / String| UserView

  JSONView -->|HTTP 200 / 201 / 400 / 404 Response| Client
  UserView -->|HTTP 200 / 201 Response| Client
  AnnouncementView -->|HTTP 200 / 201 Response| Client
  SwaggerView -->|Visual API Specification| Browser
```

---

### 📂 MVC Directory & Component Breakdown

The codebase is organized into modular directories reflecting each layer of the MVC pattern:

| MVC Layer | Directory / Folder | Core Files | Responsibility |
| :--- | :--- | :--- | :--- |
| **Model (M)** | `src/models/`<br>`docker/` | `userModel.js`<br>`announcementModel.js`<br>`init.sql` | Encapsulates business data structures, entity state, CRUD manipulation, and database schemas. |
| **View (V)** | `src/views/`<br>`src/config/` | `userView.js`<br>`announcementView.js`<br>`swagger.js`<br>`swagger.json`<br>JSON responses | Formats and delivers presentations to clients. Includes dedicated HTML templates (`userView.js` for users, `announcementView.js` for announcements), Swagger UI documentation, and JSON payloads. |
| **Controller (C)** | `src/controllers/` | `apiUserController.js`<br>`userController.js`<br>`apiAnnouncementController.js`<br>`announcementController.js`<br>`healthController.js`<br>`whiteboardController.js` | Receives client HTTP requests, validates input parameters, invokes Model operations, and formats the output View (REST JSON vs. Web HTML). |
| **Router / Dispatcher** | `src/routes/` | `index.js`<br>`apiUserRoutes.js`<br>`userRoutes.js`<br>`apiAnnouncementRoutes.js`<br>`announcementRoutes.js`<br>`healthRoutes.js`<br>`whiteboardRoutes.js` | Directs incoming HTTP requests (HTTP method + URI path) to the designated Controller handler. |
| **Middlewares** | `src/middlewares/` | `logger.js`<br>`notFoundGuardian.js`<br>`errorGuardian.js` | Intercepts requests/responses globally: terminal execution logs, 404 guardian with explicit reasons & browser redirection, and 5xx guardian with persistent file logging (`logs/error.logs`). |
| **Infrastructure & Core** | Root & `src/` | `app.js`<br>`index.js` | Configures Express middlewares (terminal logger, JSON parser, URL-encoded parser), binds port listeners, and registers Swagger UI. |

---

### 🔍 In-Depth Layer Walkthrough: Directories, Folders & Files

#### 1. 🗄️ Model Layer (`src/models/` & `docker/`)
The **Model** represents the application's domain data, data structures, and persistent database operations.
* **`src/models/userModel.js`**:
  * **Database Connection:** Connects to PostgreSQL (`users` table) using centralized `db.query` connection pool with parameterization.
  * **Resilient Architecture:** Maintains an in-memory cache and offline fallback, returning hybrid Promise objects supporting both asynchronous `await` and synchronous testing.
  * **Data Access Operations:**
    * `create(userData)`: Executes `INSERT INTO users ... ON CONFLICT (email) DO UPDATE` returning persisted entity.
    * `findAll()` / `getAll()`: Executes `SELECT ... FROM users ORDER BY id ASC`.
    * `findById(id)` / `getById(id)`: Executes `SELECT ... FROM users WHERE id = $1`.
    * `findByEmail(email)`: Executes `SELECT ... FROM users WHERE LOWER(email) = LOWER($1)`.
    * `update(id, updateData)`: Executes parameterized `UPDATE users SET ... WHERE id = $6 RETURNING ...`.
    * `delete(id)` / `remove(id)`: Executes `DELETE FROM users WHERE id = $1 RETURNING ...`.
    * `count()`: Reports total count from database/memory.
    * `clear()`: Truncates table and clears memory (test isolation).
* **`src/models/announcementModel.js`**:
  * **Database Connection:** Connects to PostgreSQL (`announcements` table) with parameterized query execution.
  * **Resilient Architecture:** Implements identical graceful fallback for isolated and containerized environments.
  * **Data Access Operations:**
    * `create(data)`: Executes `INSERT INTO announcements ... RETURNING ...`.
    * `findAll()` / `getAll()`: Executes `SELECT ... FROM announcements ORDER BY id ASC`.
    * `findById(id)` / `getById(id)`: Executes `SELECT ... FROM announcements WHERE id = $1`.
    * `findByCategory(category)`: Executes `SELECT ... WHERE LOWER(category) = LOWER($1)`.
    * `update(id, updateData)`: Executes parameterized `UPDATE announcements SET ...`.
    * `delete(id)` / `remove(id)`: Executes `DELETE FROM announcements WHERE id = $1`.
    * `count()`: Returns active count.
    * `clear()`: Truncates table and empties in-memory storage.
* **`docker/init.sql` & `migrations/`**:
  * Defines the relational PostgreSQL schema (`users` and `announcements` tables, triggers, indexes) and seed data for persistent database operations.

#### 2. 🖥️ View & Presentation Layer (`src/views/` & `src/config/`)
The **View** layer is responsible for formatting data into standardized presentations for human users, browsers, mobile applications, and API consumers:
* **`src/views/userView.js` (Dedicated Users Web View)**:
  * Generates clean, responsive HTML view templates with embedded CSS:
    * `renderUsersList(users, options)`: Renders the **Users Directory** (`GET /users`) with a table of registered alumni and an embedded **User Registration Form** (`POST /users`), plus alert banners for feedback.
    * `renderUserDetail(user)`: Renders individual user profile card view (`GET /users/:id`).
    * `renderEditUserForm(user, options)`: Renders the pre-filled edit form view (`GET /users/:id/edit`).
    * `renderError(message, statusCode)`: Renders semantic error pages (400, 404).
* **`src/views/announcementView.js` (Dedicated Announcements Web View)**:
  * Generates modern responsive HTML templates for announcement management:
    * `renderAnnouncementsList(announcements, options)`: Renders the **Announcements Board** (`GET /announcements`) with priority badges, category chips, action triggers, and an embedded **Create Announcement Form** (`POST /announcements`).
    * `renderAnnouncementDetail(announcement)`: Full announcement detail view card (`GET /announcements/:id`) with metadata badges and navigation buttons.
    * `renderEditAnnouncementForm(announcement, options)`: Pre-filled edit form view (`GET /announcements/:id/edit`) supporting in-browser form updates.
    * `renderError(message, statusCode)`: Renders semantic error pages (400, 404).
* **RESTful JSON Presentation (`res.json`)**: Formats Model data into uniform JSON responses accompanied by semantic HTTP status codes (`200 OK`, `201 Created`, `400 Bad Request`, `404 Not Found`).
* **Interactive API Documentation View (`src/config/swagger.js` & `swagger.json`)**:
  * Powered by `swagger-ui-express` and OpenAPI 3.0.
  * Served at `/api/swagger` and `/api/docs` to provide a visual, interactive GUI where human users and developers can inspect schemas, parameters, and execute live requests.
* **HTML & Plain Text Views**: Browser-oriented endpoints (`/`, `/main`, `/about`, `/hello`, `/users`, `/announcements`) serving direct textual or HTML view representations.

#### 3. 🎮 Controller Layer (`src/controllers/`)
The **Controller** acts as the intermediary between the incoming HTTP request, the Model layer, and the View layer. The system provides dedicated controllers to cleanly separate API serialization from Web views:
* **`src/controllers/apiUserController.js` (ApiUserController)**:
  * Dedicated to RESTful API consumers, Postman, mobile clients, and Swagger UI (`/api/users`).
  * `createUser`, `getAllUsers`, `getUserById`, `updateUser`, `deleteUser`.
* **`src/controllers/userController.js` (UserController)**:
  * Dedicated to standard web clients and browser interactions (`/users`).
  * Supports HTML rendering with CSS when requested by browsers (`Accept: text/html`), while gracefully supporting JSON fallback.
* **`src/controllers/apiAnnouncementController.js` (ApiAnnouncementController)**:
  * Dedicated RESTful JSON CRUD controller for `/api/announcements`.
  * `createAnnouncement`, `getAllAnnouncements`, `getAnnouncementById`, `updateAnnouncement`, `deleteAnnouncement`.
* **`src/controllers/announcementController.js` (AnnouncementController)**:
  * Dedicated Web CRUD controller for `/announcements` with full HTML View layer integration (`getAllAnnouncements`, `getAnnouncementById`, `createAnnouncement`, `getEditAnnouncementForm`, `updateAnnouncement`, `deleteAnnouncement`).
* **`src/controllers/healthController.js`**:
  * `getHealth(req, res)`: Computes server health metrics (`uptime`, system timestamp, status string) and formats the response.
* **`src/controllers/whiteboardController.js`**:
  * Contains request handlers for classroom routes (`getRoot`, `getHello`, `getHelloNamed`, `getSum`, `getMain`, `getAbout`, `getAlumni`), handling URL parameter parsing and response rendering.

#### 4. 🚦 Routing & Dispatching Layer (`src/routes/`)
Decouples URL route matching from business logic:
* **`src/routes/apiUserRoutes.js`**: Maps `.../api/users` endpoints to `ApiUserController`.
* **`src/routes/userRoutes.js`**: Maps `.../users` web endpoints to `UserController`.
* **`src/routes/apiAnnouncementRoutes.js`**: Maps `.../api/announcements` endpoints to `ApiAnnouncementController`.
* **`src/routes/announcementRoutes.js`**: Maps `.../announcements` web endpoints to `AnnouncementController`.
* **`src/routes/apiJobPostingRoutes.js`**: Maps `.../api/job-postings` endpoints to `ApiJobPostingController`.
* **`src/routes/jobPostingRoutes.js`**: Maps `.../job-postings` web endpoints to `JobPostingController`.
* **`src/routes/apiApplicationRoutes.js`**: Maps `.../api/applications` endpoints to `ApiApplicationController`.
* **`src/routes/applicationRoutes.js`**: Maps `.../applications` web endpoints to `ApplicationController`.
* **`src/routes/healthRoutes.js`**: Registers `GET /api/health` and `GET /health` mapped to `healthController.getHealth`.
* **`src/routes/whiteboardRoutes.js`**: Registers introductory educational routes mapped to `whiteboardController`.
* **`src/routes/index.js`**: Central aggregator that combines all modular sub-routers and serves the OpenAPI specification endpoints (`/api/swagger.json`, `/swagger.json`).

#### 5. 🛡️ Middleware & Guardian Layer (`src/middlewares/`)
Intercepts HTTP traffic globally to enforce logging, routing integrity, and resilient error recovery:
* **`src/middlewares/logger.js` (Terminal Request Logger)**:
  * Intercepts every incoming request and calculates exact round-trip processing duration upon response completion (`res.on('finish')`).
  * Emits standardized log entries directly to terminal `stdout`:
    ```text
    time(10:20:30 ) method (post) route( /user)  res type(201) duration (18 ms)
    ```
* **`src/middlewares/notFoundGuardian.js` (404 Guardian)**:
  * Catches unhandled routes and returns 404 responses with explicit diagnostic `reason`.
  * For API / JSON clients: returns `{ success: false, status: 404, error: "Not Found", reason: "..." }`.
  * For browser / web clients: automatically redirects invalid requests (`302`) to `/404?from=...&reason=...`.
* **`src/middlewares/errorGuardian.js` (5xx Server Error Guardian)**:
  * Express 4-argument error-handling middleware `(err, req, res, next)` catching unhandled runtime exceptions.
  * Writes persistent, structured diagnostic logs to `logs/error.logs` with timestamp, status code, method, route, client IP, reason, and full stack trace.
  * Formats friendly 500 JSON payloads for API clients and renders semantic 500 HTML views for web browsers.

#### 6. ⚙️ Application Entry Point & Infrastructure
* **`src/app.js`**: Configures Express, mounts global middlewares in order (`logger` ➡️ body parsers ➡️ Swagger ➡️ routes ➡️ `/404` ➡️ `notFoundGuardian` ➡️ `errorGuardian`), and exports the application instance.
* **`index.js`**: Main executable script that initializes HTTP listeners on ports `5000` (default) and `3000` (alternate).
* **`test/`**: Comprehensive automated test suites (203 passing tests across 12 test suites with 100% pass rate).

---

### 🔄 MVC Request-Response Lifecycle Example

To illustrate the MVC flow during execution, consider a client submitting **`POST /api/users`**:

1. **Client Request:** The client sends an HTTP `POST` request to `http://localhost:5000/api/users` with payload `{ "name": "Ece Yakali", "email": "ece@example.com" }`.
2. **Listener & Middleware (`index.js` -> `src/app.js`):** The server receives the request; Express body-parser middleware parses the request body into `req.body`.
3. **Router Dispatch (`src/routes/index.js` -> `src/routes/userRoutes.js`):** The router matches `POST /api/users` and passes execution to `apiUserController.createUser`.
4. **Controller Processing (`src/controllers/apiUserController.js`):** The controller validates that the payload is non-empty.
5. **Model Mutation (`src/models/userModel.js`):** The controller calls `userModel.create(req.body)`. The model assigns an ID, appends timestamps, stores the record, and returns the entity.
6. **View Formatting (`res.status(201).json(...)`):** The controller packages the newly created entity into a standardized JSON response view.
7. **Client Response:** Express transmits the HTTP 201 response back to the client.

---

## 🧠 The Forgetting Test (Data Volatility Demonstration)

To demonstrate why an in-memory database is insufficient for production systems and to prove the necessity of persistent storage (PostgreSQL with Docker volumes), **The Forgetting Test** was performed.

### 🧪 Test Workflow & Execution:

```text
Step 1: Initial State Check  -> GET /api/users (Returns in-memory users)
Step 2: Create a Record      -> POST /api/users {"name":"Forgetting Test User", "email":"forgetting.test@alumni.edu"}
Step 3: Verify in Memory     -> GET /api/users (Record exists in Node.js RAM / process heap)
Step 4: Container Teardown   -> docker compose down (or process termination)
Step 5: Container Restart    -> docker compose up -d (or process restart)
Step 6: Check the Record     -> GET /api/users -> THE RECORD WAS FORGOTTEN!
```

### 💻 Empirical Demonstration:

```bash
# 1. Create a new user record in memory
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Forgetting Test User","email":"forgetting.test@alumni.edu","department":"Computer Engineering"}'
# Response: HTTP 201 Created -> {"success":true,"user":{"id":1,"name":"Forgetting Test User",...}}

# 2. Verify record exists in RAM
curl http://localhost:5000/api/users
# Response: HTTP 200 OK -> [{"id":1,"name":"Forgetting Test User",...}]

# 3. Stop and tear down the container / process
docker compose down

# 4. Bring the container / process back up
docker compose up -d

# 5. Check the record again:
curl http://localhost:5000/api/users
# Response: HTTP 200 OK -> {"success":true,"count":0,"data":[]}
# Result: The record was completely wiped out from memory (forgotten)!
```

### 🎯 Architectural Conclusion:
Node.js heap memory is volatile and lifecycle-bound to the running container process. When a container restarts, memory is completely reinitialized. This experiment serves as the pedagogical justification for transitioning to a **relational database (PostgreSQL)** backed by **persistent Docker named volumes (`pgdata`)**.

---

## 📁 Project Directory Structure

```text
alumni/
├── docker/                             # Containerization and database assets
│   └── init.sql                        # Initial PostgreSQL schema & seed data (Model layer)
├── factories/                          # Mock entity generators & testing factories
│   ├── announcementFactory.js          # Announcement factory with overrides & batch generators
│   ├── jobPostingFactory.js            # Job posting factory with overrides & batch generators
│   └── userFactory.js                  # User factory with overrides & batch generators
├── migrations/                         # Idempotent SQL database migration files
│   ├── 001_create_tables.sql           # Schema definition (users, announcements, indexes, triggers)
│   ├── 002_seed_data.sql               # Initial seed data for users, announcements, and job postings
│   ├── 003_create_job_postings_table.sql # Schema definition for job_postings table
│   └── 004_create_applications_table.sql # Schema definition for applications table
├── postman/                            # Postman workspace environment and collection files
├── scripts/                            # Operational & automated administrative scripts
│   ├── make-admin.js                   # CLI utility to promote any user to administrator role
│   ├── migrate.js                      # Database creation & SQL migration runner
│   ├── seed-admin.js                   # Administrator account provisioning script
│   └── seed.js                         # Database & in-memory seeder runner using factories
├── src/                                # Application source code (MVC Architecture)
│   ├── config/                         # Environment & API documentation configurations
│   │   ├── db.js                       # Centralized PostgreSQL connection pool (node-postgres pg.Pool)
│   │   └── swagger.js                  # OpenAPI 3.0 specification definition (View layer)
│   ├── controllers/                    # Controller Layer (Request orchestration & business flow)
│   │   ├── adminController.js          # Administrator Control Center & user mutation controller
│   │   ├── announcementController.js   # Web/Application CRUD Controller for Announcements (HTML/View)
│   │   ├── apiAnnouncementController.js# Dedicated RESTful API CRUD Controller for Announcements
│   │   ├── apiAuthController.js        # Dedicated RESTful Authentication Controller (/api/auth)
│   │   ├── apiUserController.js        # Dedicated RESTful API CRUD Controller for Users (JSON responses)
│   │   ├── authController.js           # Web Authentication & Registration Controller (/register, /login)
│   │   ├── healthController.js         # System health & uptime metric handler
│   │   ├── profileController.js        # User Profile Dashboard & Self-Service Mutation Controller (/profile)
│   │   ├── userController.js           # Web/Application CRUD Controller for Users (HTML/content-negotiated)
│   │   └── whiteboardController.js     # Classroom introductory routes & calculation handlers
│   ├── middlewares/                    # Middleware Layer (Request interception, guardians & logging)
│   │   ├── authMiddleware.js           # Session token & Role-Based Access Control (RBAC) middleware
│   │   ├── errorGuardian.js            # 5xx server error guardian with file logger (logs/error.logs)
│   │   ├── logger.js                   # Terminal logger middleware: time(...) method(...) route(...) res type(...) duration(...)
│   │   └── notFoundGuardian.js         # 404 guardian middleware with reason & web redirection (/404)
│   ├── models/                         # Model Layer (Data structures & entity manipulation)
│   │   ├── announcementModel.js        # Announcement entity data store & CRUD operations
│   │   ├── applicationModel.js         # Application entity data store & M:N relations
│   │   ├── db.js                       # Database connection pool export alias
│   │   ├── jobPostingModel.js          # JobPosting entity data store & CRUD operations
│   │   └── userModel.js                # User entity data store, auth validation & RBAC invariants
│   ├── routes/                         # Router Layer (HTTP verb & URL route definitions)
│   │   ├── adminRoutes.js              # Protected Admin Control Center routes (/admin, /api/users/:id/role)
│   │   ├── apiAnnouncementRoutes.js    # Routes for .../api/announcements -> ApiAnnouncementController
│   │   ├── announcementRoutes.js       # Routes for .../announcements -> AnnouncementController
│   │   ├── apiApplicationRoutes.js     # Routes for .../api/applications -> ApiApplicationController
│   │   ├── applicationRoutes.js        # Routes for .../applications -> ApplicationController
│   │   ├── apiAuthRoutes.js            # Routes for .../api/auth -> ApiAuthController
│   │   ├── apiJobPostingRoutes.js      # Routes for .../api/job-postings -> ApiJobPostingController
│   │   ├── authRoutes.js               # Routes for /register, /login, /logout -> AuthController
│   │   ├── jobPostingRoutes.js         # Routes for .../job-postings -> JobPostingController
│   │   ├── apiUserRoutes.js            # Routes for .../api/users -> ApiUserController
│   │   ├── healthRoutes.js             # Routes for /api/health -> HealthController
│   │   ├── index.js                    # Aggregated master router & Swagger JSON endpoints
│   │   ├── profileRoutes.js            # Routes for /profile, /dashboard, /api/profile -> ProfileController
│   │   ├── userRoutes.js               # Routes for .../users -> UserController
│   │   └── whiteboardRoutes.js         # Routes for classroom endpoints (/, /hello, /sum, etc.)
│   ├── views/                          # View Layer (HTML page templates & UI rendering)
│   │   ├── adminView.js                # Administrator Control Center, directory, & user edit views
│   │   ├── announcementView.js         # Announcements board, card view & publishing form
│   │   ├── applicationView.js          # Job Applications board, detail view & submission form
│   │   ├── authView.js                 # Mintlify Aurora registration & login portal views
│   │   ├── forbiddenView.js            # Semantic 403 Forbidden Access Denied view
│   │   ├── jobPostingView.js           # Career opportunities board, card view & posting form
│   │   ├── notFoundView.js             # Generic 404 Page Not Found HTML template with reason & navigation
│   │   ├── profileView.js              # Authenticated User Profile Dashboard & settings view
│   │   ├── serverErrorView.js          # Generic 500 Server Error HTML template with reason
│   │   ├── sharedLayout.js             # Mintlify Aurora design system layout, navbar & tokens
│   │   └── userView.js                 # Users directory table, profile view & registration form
│   └── app.js                          # Express application configuration & middleware setup
├── test/                               # Automated test suites (Node.js native test runner - 274 tests)
│   ├── adminPanel.test.js              # Unit & integration tests for Admin Panel, search, edit, delete & invariants
│   ├── announcementControllers.test.js # Unit tests for ApiAnnouncementController & AnnouncementController
│   ├── announcementModel.test.js       # Unit tests for Announcement Model CRUD operations
│   ├── announcementView.test.js        # Unit and integration tests for Announcement HTML View layer
│   ├── applicationControllers.test.js  # Unit tests for ApiApplicationController & ApplicationController
│   ├── applicationModel.test.js        # Unit tests for Application Model CRUD & M:N relations
│   ├── auth.test.js                    # Unit and integration tests for Auth & Registration flows
│   ├── controllers.test.js             # Unit tests for ApiUserController & UserController CRUD
│   ├── databaseCrud.test.js            # Unit & integration tests for PostgreSQL database CRUD interfaces & resilience
│   ├── dynamicNavAndProfile.test.js    # Unit and integration tests for Dynamic Role Navigation & User Profile Dashboard
│   ├── factories.test.js               # Unit and integration tests for User & Announcement factories & seeder
│   ├── guardians.test.js               # Unit and integration tests for 404 guardian, 5xx guardian & error logs
│   ├── loggerMiddleware.test.js        # Unit and integration tests for terminal request logger middleware
│   ├── forgettingTest.test.js          # The Forgetting Test: memory volatility demonstration
│   ├── jobPostingControllers.test.js   # Unit tests for ApiJobPostingController & JobPostingController
│   ├── jobPostingModel.test.js         # Unit tests for JobPosting Model CRUD operations
│   ├── migrations.test.js              # Unit tests for SQL migrations & DB pool architecture
│   ├── roleMiddleware.test.js          # Unit and integration tests for RBAC middleware & route guarding
│   ├── routes.test.js                  # Integration tests validating all API, Web & Swagger endpoints
│   ├── userModel.test.js               # Unit tests for User Model CRUD operations
│   └── userView.test.js                # Unit and integration tests for User HTML View layer
├── .dockerignore                       # Files excluded from Docker container build
├── .env.example                        # Sample environment variable template
├── .gitignore                          # Git tracking exclusion list
├── alumni.postman_collection.json      # Exported Postman collection for automated API testing
├── ddd.md                              # Comprehensive Data Design Documentation (DDD Specification)
├── docker-compose.yml                  # Multi-container orchestration (Node.js API + PostgreSQL)
├── Dockerfile                          # Production-ready container image for the Node.js API
├── index.js                            # Server entry point (listens on ports 5000 & 3000)
├── package.json                        # Node.js project manifest & scripts
├── swagger.json                        # OpenAPI 3.0 static specification file
└── README.md                           # Comprehensive project documentation
```

---

## ⚙️ Getting Started

### 📋 Prerequisites
Ensure you have the following installed on your machine:
- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) (v18 or higher) & npm
- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)
- [Postman](https://www.postman.com/) (installed for manual and collection testing)

---

### 📥 1. Clone the Repository

```bash
git clone https://github.com/ecemyakali/alumni.git
cd alumni
```

---

### 💻 2. Local Development (Without Docker)

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   ```bash
   cp .env.example .env
   ```
   *Customize port numbers and database credentials if required.*

3. **Run Database Migrations & Create Database:**
   ```bash
   npm run migrate
   ```
   *Automatically creates `alumni_db` if needed, generates tracking table, and applies all SQL migrations.*

4. **Seed the Database & In-Memory Store (Factories & Seeder):**
   ```bash
   npm run seed
   ```
   *Uses `userFactory` and `announcementFactory` to generate and seed realistic mock records into PostgreSQL or in-memory stores.*

5. **Start the Server:**
   ```bash
   # Development mode with auto-reload (Node.js native watch mode)
   npm run dev

   # Production start
   npm start
   ```
   *The server starts listening on both `http://localhost:5000` and `http://localhost:3000`.*

6. **Run Automated Test Suite:**
   ```bash
   npm test
   ```
   *Executes all 203 automated test cases across 12 test suites covering health checks, user, announcement, job posting, and application CRUD, terminal logger, 404 guardian, 5xx guardian, error log file persistence, SQL migrations, database connections, factories, seeders, routing, views, and Swagger specs.*

7. **Run Postman Validation Runner Script:**
   ```bash
   npm run test:postman
   ```
   *Spins up an ephemeral backend instance and executes all invalid request scenarios (missing title, title > 120 chars, missing company, blank strings) and optional field edge cases against the Postman collection suite.*

---

### 🐳 3. Quick Start with Docker

To spin up both the **Node.js API** and the **PostgreSQL database** in isolated containers:

```bash
# Start containers in detached mode
docker compose up --build -d

# Follow container logs
docker compose logs -f
```

The API service will be accessible at `http://localhost:3000` / `http://localhost:5000`.

---

## 🧪 Postman & Automated API Testing

A complete Postman collection is maintained in the root directory:
* **`alumni.postman_collection.json`**

### Collection Highlights:
1. **Job Postings - Invalid Requests (Validation Rules):** Dedicated test suite with pre-configured assertions verifying 400 Bad Request responses on:
   - Missing required `title`
   - `title` exceeding maximum 120 characters limit
   - Missing required `company`
   - Whitespace / empty string payloads
   - Mutation updates violating `title` length or `company` existence
2. **Job Postings - Valid Requests (Domain Rules Verified):**
   - Creation when optional `city` and `description` are omitted (defaults location to `Remote`)
   - Creation when optional `city` is provided
3. **Automated Collection Execution:**
   ```bash
   # Automated CLI test runner
   npm run test:postman

   # Newman CLI collection execution
   npx newman run alumni.postman_collection.json
   ```

---

## 🗺️ Roadmap

- [x] Project initialization with Express.js
- [x] Docker and Docker Compose environment orchestration (`Dockerfile`, `docker-compose.yml`)
- [x] Introductory routes (`/`, `/hello`, `/hello/:name`, `/sum/:n1/:n2`, `/about`, `/alumni`)
- [x] System health check endpoint (`GET /api/health`)
- [x] In-memory user management CRUD operations (`POST`, `GET`, `PUT`, `PATCH`, `DELETE /api/users`)
- [x] Dedicated User View layer with HTML CRUD interface (`GET`, `POST`, `PUT`, `DELETE /users`)
- [x] Homework: In-memory announcement management without database (`AnnouncementModel`, `AnnouncementController`, `ApiAnnouncementController`)
- [x] Homework: Dedicated Announcement View layer with HTML CRUD board (`GET`, `POST`, `PUT`, `DELETE /announcements`)
- [x] Interactive Swagger UI documentation with User and Announcement APIs (`GET /api/swagger`)
- [x] 🧠 The Forgetting Test: In-memory data volatility & container lifecycle demonstration
- [x] 📊 Data Design Documentation (`ddd.md`): Domain schemas, ERD, and contracts
- [x] 🗄️ PostgreSQL database creation & automated migration pipeline (`migrations/`, `scripts/migrate.js`)
- [x] 🌱 Mock factories & automated database seeder (`factories/`, `scripts/seed.js`, `npm run seed`)
- [x] 🔌 Update CRUD interfaces with PostgreSQL database connections & fallback architecture (`userModel.js`, `announcementModel.js`)
- [x] 💼 Career Opportunities & Job Postings domain (`jobPostingModel.js`, `jobPostingController.js`, `apiJobPostingController.js`, `jobPostingView.js`)
- [x] 📝 Many-to-Many Job Applications action domain (`applicationModel.js`, `applicationController.js`, `apiApplicationController.js`, `applicationView.js`)
- [x] 🛡️ JobPosting Domain Validation Rules (`title` max 120 chars, `company` required, `city` & `description` optional)
- [x] 🧪 Postman negative test suite for invalid requests (`npm run test:postman`)
- [x] 📜 Terminal Request Logger Middleware (`src/middlewares/logger.js`)
- [x] 🚨 404 Guardian Middleware with explicit reason reporting (`src/middlewares/notFoundGuardian.js`)
- [x] 💥 5xx Server Error Guardian Middleware (`src/middlewares/errorGuardian.js`)
- [x] 📝 Persistent error logging to `logs/error.logs`
- [x] 🌐 Generic 404 HTML Page & automatic browser invalid request redirection (`/404`)
- [x] Automated unit and integration testing suite (203/203 tests passing - 100% pass rate)
- [ ] JWT authentication and role-based authorization middleware
- [ ] Advanced alumni search, filter, and pagination APIs
- [ ] GitHub Actions CI/CD deployment pipelines

---

## 🤝 Contributing

1. **Fork** the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Ensure new routes are added to `src/config/swagger.js` and `README.md`
4. Commit your changes (`git commit -m 'feat: Add AmazingFeature'`)
5. Push to the branch (`git push origin feature/AmazingFeature`)
6. Open a **Pull Request**

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
