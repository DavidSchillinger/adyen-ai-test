# Adyen Advanced Checkout Flow Integration - Research Summary

## 1. Advanced Flow Integration
- **Integration Pattern**: All payment requests from the client go through the Next.js server (API routes), which proxies requests to Adyen APIs.
- **Required Endpoints**: `/paymentMethods`, `/payments`, `/payments/details` (Checkout API v71+).
- **Security**: API key must be kept server-side; client key is used on the frontend.
- **Webhooks**: Required for final payment status; must be implemented server-side.
- **3D Secure & Local Methods**: Supported via web components and API.
- **PCI Compliance**: Must follow Adyen's PCI DSS guidelines.

## 2. Web Components Integration
- **NPM Package**: `@adyen/adyen-web` (install via npm/yarn).
- **Usage**: Import and render components (e.g., Card, PayPal) in React/Next.js pages.
- **Styling**: Override CSS variables for custom look; import `@adyen/adyen-web/styles/adyen.css` first.
- **Configuration**: Requires `clientKey`, `environment`, `paymentMethodsResponse`, `locale`, `countryCode`, and event handlers (`onSubmit`, `onAdditionalDetails`, etc.).
- **Event Handlers**: Must call Next.js API routes for `/payments` and `/payments/details`.

## 3. API Integration
- **Server-side**: Use Node.js/TypeScript to call Adyen APIs from Next.js API routes.
- **Authentication**: Use API key in headers for Adyen API requests.
- **Endpoints**:
  - `/paymentMethods`: Get available payment methods for shopper
  - `/payments`: Initiate payment
  - `/payments/details`: Submit additional payment details (3DS, redirects, etc.)
- **Webhook**: Implement endpoint to receive payment status notifications
- **Testing**: Use Adyen test account, test cards, and follow Adyen's test scenarios

## Dependencies
- `@adyen/adyen-web` (frontend)
- `axios` or `node-fetch` (backend HTTP requests)
- Next.js (API routes)

## Setup Checklist
- [x] Create Adyen test account, get API key and client key
- [x] Install `@adyen/adyen-web` in Next.js project
- [x] Implement API routes for `/paymentMethods`, `/payments`, `/payments/details`
- [ ] Implement webhook endpoint
- [x] Render Adyen web components in checkout page
- [x] Connect event handlers to API routes
- [x] Test with Adyen test cards and payment methods
- [ ] Prepare for PCI DSS compliance and go-live

---
This file summarizes the research and will guide the implementation phase.
