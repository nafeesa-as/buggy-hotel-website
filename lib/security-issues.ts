// BUG: File documenting intentional security vulnerabilities for competition

export const securityIssues = {
  // Authentication Issues
  auth: {
    noPasswordValidation: "Login accepts any password without validation",
    noSessionTimeout: "Sessions never expire",
    adminAccessByEmail: "Admin access granted by checking if email contains 'admin'",
    logoutNotInvalidating: "Logout doesn't properly invalidate session",
  },

  // Data Exposure
  dataExposure: {
    sensitiveDataInAPI: "Card numbers and CVV exposed in API responses",
    userIDInURL: "User IDs exposed in URL query parameters",
    userIDInDevTools: "User IDs visible in browser DevTools",
    bookingIDInURL: "Booking IDs exposed in confirmation URL",
    allBookingsAccessible: "All bookings accessible without authentication",
  },

  // Input Validation
  validation: {
    noPaymentValidation: "Payment form accepts any input without validation",
    noProfileValidation: "Profile updates have no input validation",
    noCardNumberFormat: "Card numbers not validated for format",
    noCVVProtection: "CVV stored and displayed (should never happen)",
  },

  // Admin Panel
  admin: {
    noAuthCheck: "Admin panel accessible via direct URL without auth check",
    noConfirmDelete: "Bookings can be deleted without confirmation",
    userDataExposed: "User IDs and personal data visible in admin panel",
  },

  // API Issues
  api: {
    staleData: "API returns stale cached data periodically",
    inconsistentFields: "API returns inconsistent field names",
    wrongReviews: "Reviews API sometimes returns data for wrong hotel",
    silentErrors: "API errors fail silently without user feedback",
    noRateLimiting: "No rate limiting on API endpoints",
  },
}

// BUG: This file itself is a security issue - documenting vulnerabilities
export function logSecurityIssue(issue: string) {
  console.log(`[v0] Security Issue: ${issue}`)
}
