---
name: Howie Wang
englishName: Howie Wang
title: Senior Frontend / Full-Stack Engineer
experienceYears: 7+ Years Experience
contacts:
  - label: Email
    value: ms0407954@gmail.com
    href: mailto:ms0407954@gmail.com
    type: email
  - label: GitHub
    value: github.com/strongball
    href: https://github.com/strongball
    type: github
  - label: Website
    value: strongball.github.io
    href: https://strongball.github.io
    type: website
---

# Howie Wang

Senior software engineer with 7+ years of experience specializing in financial trading platforms, cross-system shared UI libraries, and composable business modules. Deep expertise in React, TypeScript, high-load Canvas chart refactoring, and real-time WebSocket data pipelines. Experienced in building Node.js strategy backtesting and live execution runners containerized with Docker on Kubernetes, as well as LLM streaming, Human-in-the-Loop (HITL) workflows, Flutter cross-platform apps, and Next.js full-stack development.

---

<!-- section: experience -->

## Experience

### Software Developer — Zerologix Taiwan Co., Ltd.

_2022/9 – Present_

#### Shared UI & Composable Business Modules

- **Cross-Product Modularity**: Spearheaded the architecture of shared UI components and core business modules (authentication/account, order/trading flows), decoupling business logic from presentation and establishing unified conventions so multiple product teams can compose and integrate seamlessly.

#### High-Performance Canvas Charting Library

- **Composable React Architecture**: Refactored and migrated a legacy vanilla JavaScript Canvas charting library to TypeScript, designing a composable React Component Chart API that improved developer experience and extensibility.
- **High-Load Canvas Optimization**: Optimized low-level rendering, state updates, and memory management for financial charts and drawing tools, sustaining **50+ FPS** smooth interaction even with 3–5 concurrent technical indicators and 2,000+ data points.

#### Web & Cross-Platform Trading Applications

- **Web Trading & Real-Time Data**: Developed Forex and CFD trading workflows, margin/PnL calculation engines, and WebSocket optimizations for high-frequency market data updates.
- **Flutter Cross-Platform Trading App**: Built a mobile trading app from 0 to 1 with full trading API integration, transferring Web Canvas architecture patterns to Flutter `CustomPainter` for gesture-driven zoom/pan and technical indicator charts.

#### Node.js Strategy Engine & Containerized Infrastructure

- **Backtesting & Long-Running Execution**: Built a Node.js trading strategy backtesting engine and long-running live execution runners, verified with `node:test` unit tests for core financial logic.
- **Docker / Kubernetes Multi-Pod Scaling & Sync**: Containerized strategy runners with Docker on Kubernetes (K8s), supporting multiple strategies per Pod with horizontal Pod scaling; solved multi-process state synchronization across Pods to track active vs. unassigned strategies and prevent duplicate execution.

#### AI Trading Copilot & Real-Time Streaming

- **Streaming & Bidirectional Chart Interaction**: Implemented real-time LLM streaming output and Tool Calling progress visualization, enabling users to apply technical indicators and chart drawings directly via natural language commands.
- **Tool Calling & Human-in-the-Loop (HITL)**: Designed end-to-end Tool Calling orchestration integrating account state and live market queries, with conversational confirmation and HITL guardrails for high-risk order execution.

`TypeScript` `React` `Node.js` `Docker` `Kubernetes` `Nx` `pnpm` `Canvas` `WebSocket` `LLM` `LangGraph` `Vitest` `Flutter`

---

### Frontend Engineer — Clinico Inc.

_2020/4 – 2022/8 (2 yrs 5 mos)_

#### Enterprise Modernization & Member Portal

- **Web Migration & GraphQL Integration**: Modernized legacy internal enterprise systems incrementally, collaborating with backend engineers to design strongly-typed GraphQL schemas and streamline complex form workflows.
- **Data Visualization & Hardware Integration**: Built interactive SVG audiograms for clinical workflows and developed an Electron desktop tool integrating smartcard readers and label printers.
- **Full-Stack Member Portal**: Architected frontend pages and backend APIs using Next.js for subscription management, order tracking, and CPAP respiratory device data queries.

`React` `TypeScript` `Next.js` `GraphQL` `Node.js` `Electron`

---

### Frontend Engineer — GatherMaster

_2019/2 – 2020/3 (1 yr 2 mos)_

#### Venue Booking Platform

- **Booking & Payment Integration**: Built an SEO-friendly hourly venue rental platform with Nuxt.js (SSR), integrating Stripe, PayPal, ECPay payment gateways, and third-party OAuth login.

`Nuxt.js` `Node.js` `GraphQL` `SSR`

---

<!-- section: skills -->

## Skills

- **Languages**: TypeScript, JavaScript, Python, Dart
- **Frontend & Tooling**: React, Next.js, Canvas, pnpm, Nx, Vitest, Flutter
- **Backend & Infrastructure**: Node.js, GraphQL, WebSocket, Docker, Kubernetes (K8s)
- **AI & ML**: LangGraph, LangChain, PyTorch

---

<!-- section: projects -->

## Projects

### Travel Web — AI Trip Planner & Multi-Currency Expense Tracker

- GitHub: [github.com/strongball/travel-web](https://github.com/strongball/travel-web)
- Live Demo: [strongball.github.io/travel-web/?demo=1](https://strongball.github.io/travel-web/?demo=1)
- **Browser-Side LangGraph & HITL**: Executed LangGraph workflows directly in the browser with Supabase Postgres state persistence; implemented Human-in-the-Loop (HITL) interrupt confirmation for itinerary and todo mutations.
- **AI Receipt Scanning for Expense Tracking**: Integrated Gemini API to parse multilingual receipts, automatically extracting line items and amounts with real-time total verification to streamline expense entry.
- **Server-Side API Proxy & Access Control**: Proxied third-party AI requests through JWT-authenticated Supabase Edge Functions to keep credentials server-side, enforced per-user data isolation with Postgres RLS, and integrated Google Maps API for daily route planning.

`React 19` `TypeScript` `LangGraph` `Gemini API` `Supabase` `Google Maps`

---

<!-- section: education -->

## Education

### National Sun Yat-sen University — M.S. in Management Information Systems

_2017/9 – 2018/8_

- Hands-on experience with PyTorch and deep learning neural networks.

### National Sun Yat-sen University — B.B.A. in Management Information Systems

_2013/9 – 2017/7_
