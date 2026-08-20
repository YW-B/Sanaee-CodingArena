# 🔧 Sanayee (صنايعي) — Uber for Tradesmen in Egypt

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Gemini API](https://img.shields.io/badge/AI-Google%20Gemini%20Live%20API-blue.svg)](https://ai.google.dev/)
[![Platform](https://img.shields.io/badge/Platform-Flutter%20%7C%20Node.js%20%7C%20FastAPI-green.svg)]()

**Sanayee** is an on-demand home maintenance marketplace tailored for Egypt. It bridges the gap between homeowners and skilled technicians (Plumbers, Electricians, Carpenters, HVAC specialists) using an Uber-like dispatch engine powered by **multimodal Gemini AI** (Live Voice and Natural Language) in Egyptian Arabic (`ar-EG`).

---

## 📌 Features

### 👤 Customer Experience
* **Voice & Chat AI Booking:** Explain problems naturally in Egyptian Arabic (e.g., *"الحنفية بتنقط ومحتاج سباك دلوقتي"*) via text or the **Gemini Live Multimodal Voice API**.
* **AI Diagnostics & Scope Estimation:** Gemini classifies the craft category, estimates required materials, and suggests a fair price range based on current Egyptian market rates.
* **Real-Time Dispatch & Tracking:** Instant matchmaking with the closest available tradesman and live GPS tracking of their arrival.
* **Flexible Payments:** Support for Cash on Delivery (COD), Vodafone Cash/InstaPay, and credit/debit cards via local payment gateways (Paymob / Fawry).
* **Two-Way Ratings & Reviews:** Transparent feedback loop to maintain work quality and safety.

### 🛠️ Tradesman Mode (Sanayee Partner)
* **One-Tap Go Online/Offline:** Toggle availability and accept instant job dispatch requests nearby.
* **Interactive Job Feeds:** View fault breakdown, estimated payout, and customer location before accepting.
* **Turn-by-Turn Navigation:** Direct route calculation to the customer’s doorstep.
* **Daily/Weekly Earnings Dashboard:** Track completed orders, tips, and instant payouts to digital wallets.
* **National ID & Verification:** Strict KYC onboarding to verify trade licensing and criminal records.

---

## 🏗️ System Architecture

```text
               +-------------------------------------------------+
               |             Mobile App (Flutter / React Native) |
               +-----------------------+-------------------------+
                                       |
                   +-------------------+-------------------+
                   | (Voice Stream / WS)                   | (REST / GraphQL)
                   v                                       v
      +-------------------------+             +-------------------------+
      |  Gemini Multimodal Live |             |     Backend Services    |
      |   - ar-EG Speech-to-Text|             |   - Auth & Matching     |
      |   - Problem Diagnosis   |             |   - Order Dispatch      |
      |   - Structured JSON Extr|             |   - Billing & Escrow    |
      +------------+------------+             +------------+------------+
                   |                                       |
                   +------------------->+<-----------------+
                                        |
                             +----------v----------+
                             | PostgreSQL + PostGIS|
                             | (Geo-Spatial Query) |
                             +---------------------+


Vercel Deployed App:
https://sanay3ee-codingarena.vercel.app/
