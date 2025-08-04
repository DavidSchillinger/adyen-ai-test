"use client";
import { useEffect, useRef, useState } from "react";
import { AdyenCheckout, CoreConfiguration, Dropin } from "@adyen/adyen-web";
import "@adyen/adyen-web/styles/adyen.css";

export default function PaymentPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function setupAdyen() {
      setLoading(true);
      setError(null);
      try {
        // Fetch payment methods from API
        const res = await fetch("/api/paymentMethods", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            countryCode: "NL",
            amount: { currency: "EUR", value: 1000 },
            channel: "Web",
            shopperLocale: "en-US"
          })
        });
        const paymentMethodsResponse = await res.json();
        if (!res.ok) throw new Error(paymentMethodsResponse.error || "Failed to fetch payment methods");

        // Get client key from env (for demo, replace with your own method)
        const clientKey = process.env.NEXT_PUBLIC_ADYEN_CLIENT_KEY || "test_CLIENT_KEY";

        const configuration: CoreConfiguration = {
          paymentMethodsResponse,
          clientKey,
          locale: "en-US",
          environment: "test" as const,
          amount: { value: 1000, currency: "EUR" },
          countryCode: "NL",
          onSubmit: async (state, component) => {
            try {
              const res = await fetch("/api/payments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...state.data, amount: { value: 1000, currency: "EUR" }, reference: "ORDER123", returnUrl: window.location.href })
              });
              const result = await res.json();
              if (result.action) {
                component.handleAction(result.action);
              } else if (result.resultCode) {
                alert("Payment result: " + result.resultCode);
              } else {
                alert("Payment failed");
              }
            } catch (err) {
              const message = err instanceof Error ? err.message : String(err);
              alert("Payment error: " + message);
            }
          },
          onAdditionalDetails: async (state, component) => {
            try {
              const res = await fetch("/api/payments/details", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(state.data)
              });
              const result = await res.json();
              if (result.action) {
                component.handleAction(result.action);
              } else if (result.resultCode) {
                alert("Payment result: " + result.resultCode);
              } else {
                alert("Payment failed");
              }
            } catch (err) {
              const message = err instanceof Error ? err.message : String(err);
              alert("Details error: " + message);
            }
          },
        };

        const checkout = await AdyenCheckout(configuration);
        if (containerRef.current) {
          const dropin = new Dropin(checkout, {});
          dropin.mount(containerRef.current);
        }
      } catch (err: any) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    setupAdyen();
  }, []);

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2>Adyen Payment</h2>
      {loading && <p>Loading payment form...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <div ref={containerRef} />
    </div>
  );
}
