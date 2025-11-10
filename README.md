# HerdSense AI — Livestock Intelligence Platform

A unified command center for modern livestock operations: RFID identity, reproduction analytics, herd health, and live IoT sensor intelligence in a single operational dashboard.

---

## Project Overview

Commercial dairy and breeding farms run on data that is usually scattered across paper records, spreadsheets, isolated RFID readers, and disconnected sensor apps. That fragmentation is expensive: missed heat windows lower conception rates, undetected illness spreads through a herd, and audit-readiness becomes a manual scramble.

**HerdSense AI** consolidates the entire herd operation into one screen. It connects animal identity (RFID), the reproduction lifecycle, health monitoring, and IoT sensor streams into a coherent decision-support interface so farm teams act on signal instead of chasing it.

**The problem it solves**
- Fragmented herd data spread across devices, logbooks, and tools
- Heat and calving windows missed because cycle data is not centralized
- Health issues caught late due to no continuous monitoring view
- Compliance and breeding reporting that is slow and manual

**Target users**
- Farm managers needing a single operational view across all barns
- Veterinarians tracking treatments, anomalies, and health status
- Breeding specialists managing heat, insemination, and pregnancy cycles
- Farm workers performing RFID scans and field actions
- Auditors requiring traceable identity and event records

**Business value**
- Higher conception rates through timely heat and cycle visibility
- Reduced herd losses via early health-anomaly surfacing
- Lower operational overhead with one tool instead of many
- Faster, audit-ready reporting across identity, health, and breeding

**Key differentiators**
- Operations-first UX designed around real farm workflows, not generic CRUD
- RFID identity as the backbone tying every record to a verified animal
- Reproduction pipeline modeled as a true lifecycle, not a flat list
- Live sensor and alert patterns that scale to thousands of animals
- Role-aware information architecture across the entire team

---

## Demo

| Resource | Link |
| -------- | ---- |
| Live Demo | _Add deployment URL here_ |
| GitHub Repository | _Add repository URL here_ |
| Loom Video Walkthrough | https://www.loom.com/share/d66d7f1c512449f6860a488ede4866e5 |

---

## Screenshots

**Livestock Intelligence Dashboard** — farm-wide KPIs, activity and heat trends, reproduction mix, and priority alerts.

![Dashboard](Images/Screenshot%202026-06-15%20203128.png)

**Animals Directory** — searchable herd registry with RFID, breed, group, reproduction, and health status.

![Animals Directory](Images/Screenshot%202026-06-15%20203145.png)

**Live RFID Scan Mode** — scan workflow with matched-profile resolution and unknown-tag handling.

![RFID Scan](Images/Screenshot%202026-06-15%20203201.png)

**Reproduction Dashboard** — heat, breeding readiness, pregnancy rate, days open, and the breeding pipeline.

![Reproduction Dashboard](Images/Screenshot%202026-06-15%20203226.png)

**IoT Sensor Dashboard** — sensor ingestion stream, temperature trends, battery, and gateway uptime.

![IoT Sensor Dashboard](Images/Screenshot%202026-06-15%20203240.png)

**Alerts Center** — centralized reproduction, health, RFID, and device alerts with severity and AI insight.

![Alerts Center](Images/Screenshot%202026-06-15%20203257.png)

---

## Key Features

| Feature | Description | Business Value |
| ------- | ----------- | -------------- |
| Animal Registry | Searchable herd directory with RFID tag, breed, group, barn, reproduction status, health status, and sensor sync state. | Single source of truth for every animal; eliminates scattered records. |
| Animal Profile | Per-animal view of identity, reproduction timeline, health summary, sensor readings, RFID state, and recommended actions. | Faster, better-informed decisions at the individual-animal level. |
| RFID Scan Mode | Scan workflow that resolves matched animal profiles and handles unknown tags for assignment. | Cuts manual lookup time; enforces verified identity at the point of work. |
| Reproduction Dashboard | Herd-level pregnancy rate, heat alerts, days open, breeding readiness, and pipeline buckets. | Protects fertility KPIs that directly drive farm revenue. |
| Cycle Tracker | Lifecycle table for heat, insemination, pregnancy checks, due dates, and calving windows. | Prevents missed breeding and calving events. |
| Heat Detection | Confidence-scored heat signals from activity and rumination changes with recommended action. | Improves insemination timing and conception rates. |
| Health Monitoring | Treatment status, latest issues, assigned vet, and vaccination-ready workflows. | Earlier intervention; reduced losses and treatment cost. |
| IoT Sensor Dashboard | Ingestion stream and charts for temperature, activity, rumination, gateways, and battery. | Continuous visibility into herd and device health. |
| Device Management | Inventory of RFID readers, gateways, and body-temperature, rumination, and activity sensors. | Maximizes uptime of the data-collection layer. |
| Alerts Center | Unified reproduction, health, RFID, and device alerts with severity and resolution workflow. | Centralized triage so nothing critical is missed. |
| Reports | Builder for herd, reproduction, RFID registry, sensor anomaly, and compliance audit reports. | Audit-ready exports without manual compilation. |
| Team & Settings | Role-based team management and configurable thresholds for RFID, reproduction, sensors, and audit rules. | Operational governance and tunable alerting per farm. |

---

## System Architecture

The application is a single-page React frontend organized into clear layers. Domain logic is decoupled from the UI through a dedicated service layer, which today resolves against an in-memory data store and is intentionally structured as the integration seam for a future backend.

```
            User (Farm Manager · Vet · Breeder · Worker · Auditor)
                                  |
                                  v
          Frontend  —  React SPA (routing, layout shell, pages)
                                  |
                                  v
        State Layer  —  Zustand global store (farm context, alerts)
                                  |
                                  v
        Service Layer  —  Async domain APIs (animals, reproduction,
                          sensors, devices, alerts, reports, AI)
                                  |
                                  v
        Data Store  —  Mock dataset (integration-ready for REST/GraphQL)
```

| Layer | Responsibility |
| ----- | -------------- |
| User | Role-based personas interacting with workflow-specific views. |
| Frontend | React + React Router SPA: layout shell, sidebar navigation, and 14 feature pages. |
| State Layer | Zustand store holding shared application state such as the selected farm and alert resolution. |
| Service Layer | Promise-based domain services that simulate network latency and isolate the UI from data sources. |
| Data Store | Centralized mock dataset; the service layer is the single swap point for a real API. |

This separation means the entire UI can be pointed at a production backend by replacing one layer — the service module — without touching pages or components.

---

## Technology Stack

| Category | Technology | Notes |
| -------- | ---------- | ----- |
| Frontend | React, Vite | Component-driven SPA with fast HMR dev server and optimized builds. |
| Routing | React Router DOM | Declarative routing across all feature pages with fallback redirect. |
| State Management | Zustand | Lightweight global store without boilerplate or context nesting. |
| Data Visualization | Recharts | Area, bar, and pie charts for trends and herd distributions. |
| Icons / UI | Lucide React | Consistent icon system across navigation and cards. |
| Date Utilities | date-fns | Included for date handling across reproduction and event flows. |
| Service Layer | Promise-based mock API | Simulated async domain services; integration seam for a real backend. |
| Styling | Custom CSS design system | Responsive layout with shared design tokens and components. |
| Build / DevOps | Vite (build, dev, preview) | Single-command local dev and production bundle. |

**Backend, Database, Authentication, and AI Services:** the current build is a frontend product with a fully abstracted service layer and AI-insight surfaces (heat confidence, daily briefing, alert insights) rendered from simulated services. These layers are deliberately isolated so a production backend, persistence store, identity provider, and live model can be integrated without reworking the UI.

---

## Core Workflows

**User workflow (field & operations)**
1. Open the dashboard for a farm-wide view of KPIs, trends, and priority alerts.
2. Search the Animals Directory or use RFID Scan Mode to resolve an animal.
3. Open the Animal Profile to review identity, reproduction, health, and sensor data.
4. Take action — record a health check, log a breeding event, or open a profile.

**Admin workflow (management & governance)**
1. Manage team members and roles in the Team view.
2. Configure thresholds for RFID, reproduction, sensors, notifications, and audit rules in Settings.
3. Build and export herd, reproduction, RFID, anomaly, and compliance reports.

**Data processing workflow (sensor & device)**
1. Devices and sensors emit readings into the IoT Sensor Dashboard stream.
2. Readings are evaluated against status thresholds (normal, warning, alert).
3. Anomalies surface in the Alerts Center for triage and resolution.

**AI workflow (decision support)**
1. Activity and rumination signals drive confidence-scored heat detection.
2. A daily AI briefing summarizes herd-wide priorities for the day.
3. Each alert carries an AI insight explaining the underlying signal and recommended action.

---

## Project Structure

```txt
src/
  components/
    common/        Reusable UI: PageHeader, KpiCard, Badge, DataTable
    layout/        App shell and sidebar navigation
  pages/           14 feature pages (Dashboard, Animals, RFID, Reproduction,
                   Health, Sensors, Devices, Alerts, Reports, Team, Settings...)
  routes/          Centralized route definitions with fallback redirect
  store/           Zustand global state (selected farm, alerts)
  services/        Promise-based domain service layer (backend integration seam)
  data/            Centralized mock dataset for herd, sensors, alerts, reports
  utils/           Shared helpers (status tone mapping)
```

| Folder | Responsibility |
| ------ | -------------- |
| `components/common` | Presentational building blocks reused across every page. |
| `components/layout` | Persistent shell and navigation structure. |
| `pages` | Self-contained feature screens mapped one-to-one to routes. |
| `routes` | Single source of truth for navigation and URL structure. |
| `store` | Cross-cutting application state shared between pages. |
| `services` | Domain APIs that decouple the UI from the data source. |
| `data` | Mock domain dataset, isolated for easy replacement. |
| `utils` | Pure helpers shared across the UI. |

---

## Security & Performance

The current build is a frontend application; the points below describe the implemented design and the production posture the architecture is built to support.

- **Authentication** — The service layer is structured as a single integration seam where token-based authentication (e.g., JWT/OAuth) can be enforced before any data call.
- **Authorization** — The UI is already role-aware (Farm Manager, Veterinarian, Worker, Breeding Specialist), giving a clear model for backend role-based access control.
- **Input Validation** — Workflow inputs (search, RFID scan, event creation) are centralized in services, making them the natural place for schema validation when wired to an API.
- **Data Protection** — A single data-access layer means encryption-in-transit and access policies can be applied in one place rather than scattered across the UI.
- **Performance Optimizations** — Vite production bundling, a lightweight Zustand store, route-based page separation, and `ResponsiveContainer` charts keep the interface fast and responsive.
- **Scalability Considerations** — Decoupled service and data layers, component reuse, and centralized routing let the app grow to more farms, animals, and feature pages without architectural change. The service layer can be swapped for paginated/streamed APIs without UI rework.

---

## Installation & Local Setup

**Prerequisites:** Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Open the app
# Vite prints a local URL (default http://localhost:5173)
```

```bash
# Production build
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment

The project builds to a static, framework-agnostic bundle via `npm run build`, producing an optimized `dist/` directory. It can be deployed to any static host or CDN — such as Vercel, Netlify, Cloudflare Pages, AWS S3 + CloudFront, or any container serving static assets — with no server runtime required. When a backend is introduced, the static frontend and the API can be deployed independently behind a single domain.

---

## Future Enhancements

1. **Production backend** — Replace the mock service layer with a REST or GraphQL API and persistent database.
2. **Authentication & RBAC** — Add identity provider integration and enforce the existing role model server-side.
3. **Live IoT pipeline** — Stream real sensor data via WebSockets/MQTT with time-series storage.
4. **Predictive AI models** — Train heat-detection and health-anomaly models on historical herd data.
5. **Multi-farm tenancy** — Full organization/farm isolation with per-tenant configuration and billing.
6. **Mobile field app** — Offline-capable companion app for RFID scanning and on-site actions.
7. **Notification channels** — SMS, email, and push delivery for critical alerts.
8. **Automated reporting** — Scheduled report generation and delivery for compliance and audits.
9. **Observability** — Application monitoring, audit logging, and device-health telemetry.
10. **Integrations** — Connect to herd-management, ERP, and government compliance systems.

---

## Why This Project Stands Out

- **Real-world business use case** — It targets a genuine, costly problem in commercial livestock operations: fragmented herd data that erodes fertility, health, and compliance outcomes.
- **Product thinking** — Features are organized around how farm teams actually work — scan, assess, act — rather than around database tables.
- **Architecture decisions** — A clean separation between UI, state, services, and data keeps the codebase understandable and makes backend integration a single, contained change.
- **Scalability design** — Reusable components, centralized routing, and a swappable data layer allow the platform to grow across farms, herds, and features without rework.
- **Maintainability** — Consistent patterns, one-to-one route-to-page mapping, and shared primitives make the project easy for a team to extend.
- **Production-readiness** — A fast Vite build, framework-agnostic static output, and clearly defined integration seams mean the path from portfolio build to production system is short and deliberate.
