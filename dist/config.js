// Release settings. Keep ready:false until the live Dodo product, a live-mode app build and a signed/notarized installer exist.
// Add ?checkout=test to the page URL to use the Dodo test-mode checkout without changing what visitors see.
window.STAPLY_RELEASE = Object.freeze({
  prices: Object.freeze({ INR: 999, USD: 19 }), // tax-exclusive: GST/VAT is added at checkout
  checkoutUrl: '',
  testCheckoutUrl: 'https://test.checkout.dodopayments.com/buy/pdt_0Npjc5Su6yCCG3kLABupp?quantity=1',
  ready: false
});
