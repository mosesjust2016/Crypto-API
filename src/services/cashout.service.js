// Integrate real providers here (e.g., Flutterwave/Paystack/mobile money).
export const initiatePayout = async ({ amount, currency, method, accountRef }) => {
  // TODO: call provider API, return provider payout id
  return { provider: 'stub', providerRef: `demo_${Date.now()}` };
};
