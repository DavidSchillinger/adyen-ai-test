# Adyen API Endpoint Test Cases

## /api/paymentMethods

### Valid Request
curl -X POST http://localhost:3000/api/paymentMethods \
  -H "Content-Type: application/json" \
  -d '{"countryCode":"NL","amount":{"currency":"EUR","value":1000},"channel":"Web"}'

### Invalid JSON
curl -X POST http://localhost:3000/api/paymentMethods \
  -H "Content-Type: application/json" \
  -d '{invalid json}'

## /api/payments

### Missing Required Fields
curl -X POST http://localhost:3000/api/payments \
  -H "Content-Type: application/json" \
  -d '{}'

## /api/payments/details

### Empty Body
curl -X POST http://localhost:3000/api/payments/details \
  -H "Content-Type: application/json" \
  -d '{}'

