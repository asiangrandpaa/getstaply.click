// Release settings. ready:true sends Get Staply to the live Dodo checkout (live product, live-mode app build). The app is ad-hoc signed, not notarized, by choice.
// Add ?checkout=test to the page URL to use the Dodo test-mode checkout without changing what visitors see.
window.STAPLY_RELEASE = Object.freeze({
  prices: Object.freeze({ INR: 999, USD: 19 }), // tax-exclusive: GST/VAT is added at checkout
  checkoutUrl: 'https://checkout.dodopayments.com/buy/pdt_0NpnQjJ0sqeOQNKxVE1rz?quantity=1',
  testCheckoutUrl: 'https://test.checkout.dodopayments.com/buy/pdt_0Npjc5Su6yCCG3kLABupp?quantity=1',
  ready: true
});
