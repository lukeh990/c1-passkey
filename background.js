const COOKIE_NAME = "c1_passkey_status";
const COOKIE_VALUE = "active";
const DOMAIN = ".capitalone.com";

// Set cookie function
function setCookie(details) {
  try {
    browser.cookies.set({
      url: details.url,
      name: COOKIE_NAME,
      value: COOKIE_VALUE,
      domain: DOMAIN,
      path: "/",
      secure: true,
      httpOnly: false,
      sameSite: "no_restriction"
    });
  } catch (e) {
    console.error("Failed to set cookie:", e);
  }
}

// Fire as early as possible during request lifecycle
browser.webRequest.onBeforeRequest.addListener(
  (details) => {
    setCookie(details);
  },
  { urls: ["*://*.capitalone.com/*"] }
);

// Also reinforce after headers received (extra reliability)
browser.webRequest.onHeadersReceived.addListener(
  (details) => {
    setCookie(details);
  },
  { urls: ["*://*.capitalone.com/*"] }
);
