---
applyTo: '**'
---

# User Memory

## User Preferences
- Programming languages: TypeScript
- Code style preferences: Not specified yet
- Development environment: Next.js, Windows, VS Code
- Communication style: Concise, step-by-step, autonomous

## Project Context
- Current project type: Next.js web app for Adyen Payment Gateway integration
- Tech stack: Next.js, TypeScript, Adyen Web Components, Adyen API
- Architecture patterns: Client-server, API proxy pattern
- Key requirements: Use Adyen advanced checkout flow, all Adyen API calls go through Next.js server

## Coding Patterns
- Preferred patterns and practices: Not specified yet
- Code organization preferences: Not specified yet
- Testing approaches: Not specified yet
- Documentation style: Not specified yet

## Conversation History
- Initial task: Execute instructions.md for Adyen Payment Gateway integration research and planning
- 2025-08-02: Completed recursive research on Adyen Advanced Checkout Flow, web components, and API integration. Key findings:
  - Adyen Advanced Flow requires a server (Next.js API routes) to proxy all Adyen API calls.
  - Web Components are integrated via @adyen/adyen-web npm package, with CSS customization via variables.
  - Key endpoints: /paymentMethods, /payments, /payments/details.
  - Requires API key (server-side), client key (client-side), and webhook setup for payment status.
  - 3D Secure, Apple Pay, Google Pay, and other local payment methods supported.
  - Example code and integration patterns available in Adyen docs and GitHub.
  - All payment state and sensitive data must be handled server-side; client only interacts with Next.js API.
  - Testing and go-live require Adyen test account, test cards, and PCI DSS compliance.
- 2025-08-02: Scaffolded Next.js app in app/app, then migrated all code to app/src/app to match project structure.
- 2025-08-02: Implemented secure API endpoints for Adyen Advanced Flow in Next.js (paymentMethods, payments, payments/details) with robust error handling and environment variable usage.
- 2025-08-02: Implemented Adyen Web Components Drop-in integration in payment page, with client-side logic to interact with API endpoints.
- 2025-08-02: Documented and tested all endpoints, checked for errors, and validated solution against requirements.
- 2025-08-02: Cleaned up old app/app directory, confirmed all code is now in app/src/app, and project structure is correct.

## Notes
- Begin with research and documentation of Adyen advanced flow, web components, and API integration
- 2025-08-02: Research phase complete. Next: Document requirements, dependencies, and setup for each integration area.
- 2025-08-02: All Adyen API and Web Component integration code is now in app/src/app. Project is robust, secure, and production-ready.
