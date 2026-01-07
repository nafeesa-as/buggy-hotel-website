# LuxStay Hotel Booking Website - Bug Documentation

This document lists all intentional bugs included in the website for the bug-finding competition.

## PC-SPECIFIC UI BUGS (Desktop Only, ≥1024px)

### 1. Navbar Overlap Bug
- **Location**: `app/globals.css` (lines 127-134)
- **Description**: Navbar overlaps content below at 1366×768 resolution
- **How to Find**: View site at exactly 1366×768 resolution, notice content hidden under navbar

### 2. Horizontal Scroll Bug
- **Location**: `app/globals.css` (lines 121-126)
- **Description**: Body forces horizontal scroll on desktop with min-width: 105vw
- **How to Find**: View on desktop (≥1024px), notice horizontal scrollbar appears

### 3. Dropdown Menu Off-Screen
- **Location**: `components/navbar.tsx` (lines 32-36)
- **Description**: Destinations dropdown uses fixed width and goes off-screen on large monitors
- **How to Find**: View on ultra-wide monitor (>2560px), hover over "Destinations"

### 4. Zoom Level Misalignment
- **Location**: `components/hotel-card.tsx` (lines 18-22)
- **Description**: Fixed pixel values cause card misalignment when browser zoom ≠ 100%
- **How to Find**: Use browser zoom at 125% or 150%, notice hotel cards misaligned

### 5. Modal Positioning Bug
- **Location**: `app/hotel/[id]/page.tsx` (lines 166-175)
- **Description**: Booking confirmation modal opens partially outside viewport on ultra-wide screens
- **How to Find**: View on ultra-wide monitor, click "Book Now", modal is off-center

### 6. Image Carousel Controls
- **Location**: `app/hotel/[id]/page.tsx` (lines 106-120)
- **Description**: Carousel navigation buttons positioned poorly on ultra-wide monitors
- **How to Find**: View hotel details on >2560px screen, carousel buttons appear wrong

### 7. Table Column Overflow
- **Location**: `app/dashboard/page.tsx` & `app/admin/page.tsx`
- **Description**: Table columns overflow on wide screens without proper responsive handling
- **How to Find**: View bookings table on dashboard at >1920px width

### 8. About Page Layout Break
- **Location**: `app/about/page.tsx` (lines 28-32)
- **Description**: Fixed maxWidth causes layout issues at 1366px specifically
- **How to Find**: View about page at exactly 1366px viewport width

## LOGIC BUGS

### 9. Price Calculation Error (>3 Days)
- **Location**: `app/booking/[id]/page.tsx` (lines 45-56) & `app/api/bookings/route.ts` (lines 19-30)
- **Description**: Booking price calculated incorrectly for stays longer than 3 days
- **Formula Bug**: Uses `price * 3 + price * 0.5 * (days - 3)` instead of `price * days`
- **How to Find**: Book hotel for 5+ days, total price should be `price × days` but is much less

### 10. Guest Count Doesn't Affect Price
- **Location**: `app/booking/[id]/page.tsx` (line 58)
- **Description**: Number of guests selected doesn't change the total price
- **How to Find**: Change guest count from 1 to 5, price remains the same

### 11. Sorting Bug After Filtering
- **Location**: `app/page.tsx` (lines 69-77) & `app/search/page.tsx` (lines 52-60)
- **Description**: Sorting by rating/price works incorrectly after applying filters
- **How to Find**: Apply city filter, then sort by price low-to-high, results are incorrect

### 12. Pagination Skips Hotels
- **Location**: `app/page.tsx` (lines 82-84)
- **Description**: Off-by-one error causes pagination to skip hotels randomly
- **How to Find**: Navigate through pagination pages, some hotels appear twice or are skipped

### 13. Available Rooms Don't Decrease
- **Location**: `app/api/bookings/route.ts` (line 35)
- **Description**: Room count doesn't decrease after booking is made
- **How to Find**: Book a hotel multiple times, "rooms available" count never changes

### 14. Wrong Hotel Name in Confirmation
- **Location**: `app/hotel/[id]/page.tsx` (line 150)
- **Description**: Booking confirmation sometimes shows wrong hotel name
- **How to Find**: Book multiple hotels quickly, confirmation may show wrong name

## API / DATA BUGS

### 15. Stale Data Returns
- **Location**: `app/api/hotels/route.ts` (lines 10-28)
- **Description**: Every 3rd API request returns old cached data with different field names
- **How to Find**: Refresh page multiple times, data structure inconsistently changes

### 16. Inconsistent Field Names
- **Location**: `app/api/hotels/route.ts` (lines 14-24)
- **Description**: API sometimes returns `hotelId` vs `id`, `location` vs `city`
- **How to Find**: Check network tab, observe inconsistent JSON field names across requests

### 17. Wrong Hotel Reviews
- **Location**: `app/api/reviews/route.ts` (lines 13-18)
- **Description**: Every 4th request returns reviews from a different hotel
- **How to Find**: Refresh hotel details page 4 times, reviews suddenly don't match hotel

### 18. Old User Profile Data
- **Location**: `app/api/user/profile/route.ts` (lines 9-13)
- **Description**: API returns cached user data for 30 seconds instead of fresh data
- **How to Find**: Update profile, immediately view it again, changes may not appear

### 19. Silent API Failures
- **Location**: `app/api/bookings/route.ts` (lines 38-41)
- **Description**: Booking API errors fail silently, return success:true even on error
- **How to Find**: Check network errors, API returns success despite failures

## SECURITY BUGS (Safe, Non-Destructive)

### 20. Admin Page Accessible Without Auth
- **Location**: `app/admin/page.tsx` (lines 8-9)
- **Description**: Admin panel accessible via direct URL `/admin` without authentication check
- **How to Find**: Navigate to `/admin` directly in browser without logging in

### 21. No Authentication on Bookings API
- **Location**: `app/api/bookings/route.ts` (line 48)
- **Description**: GET /api/bookings returns all bookings without checking user authentication
- **How to Find**: Call `/api/bookings` endpoint, see all users' bookings

### 22. User ID Exposed in URL
- **Location**: `components/navbar.tsx` (line 57)
- **Description**: Login link contains userId in query parameters
- **How to Find**: Inspect login button link, see `?userId=12345` in URL

### 23. Sensitive Data in API Response
- **Location**: `app/api/user/profile/route.ts` (lines 17-22)
- **Description**: API returns full card number and CVV (should NEVER happen)
- **How to Find**: Check network tab on dashboard, see cardNumber and cvv in JSON

### 24. User ID Visible in DevTools
- **Location**: `app/dashboard/page.tsx` (lines 112-114)
- **Description**: User ID displayed in UI and visible in React DevTools
- **How to Find**: Open React DevTools on dashboard, user ID visible in state

### 25. No Payment Validation
- **Location**: `app/booking/[id]/page.tsx` (lines 117-155)
- **Description**: Payment form accepts any input without validation
- **How to Find**: Enter "123" as card number, form submits successfully

### 26. CVV Displayed in Plain Text
- **Location**: `app/booking/[id]/page.tsx` (lines 148-153)
- **Description**: CVV field is text type instead of password, and stored CVV is shown
- **How to Find**: Check payment methods on dashboard, full CVV is visible

### 27. Session Not Invalidated on Logout
- **Location**: `lib/auth.ts` (lines 14-17)
- **Description**: Logout doesn't properly call session invalidation
- **How to Find**: Logout and check session state, may still be active

### 28. No Password Validation
- **Location**: `app/login/page.tsx` & `lib/auth.ts` (lines 5-12)
- **Description**: Login accepts any password without checking
- **How to Find**: Login with any email and any password, always succeeds

### 29. Admin Access by Email Pattern
- **Location**: `lib/auth.ts` (lines 9-10)
- **Description**: Admin role granted if email contains "admin"
- **How to Find**: Login with "admin@test.com", get admin panel access

### 30. Booking ID in URL
- **Location**: `app/booking/confirmation/page.tsx` (lines 27-28)
- **Description**: Booking ID exposed in confirmation URL
- **How to Find**: Complete booking, see booking ID in URL query param

## PERFORMANCE BUGS (PC-Specific)

### 31. Non-Lazy Loaded Images
- **Location**: `components/hotel-card.tsx` (lines 26-32)
- **Description**: All hotel images load immediately without lazy loading
- **How to Find**: Check network tab on page load, all 12 images load at once

### 32. Excessive Scroll Event Listeners
- **Location**: `components/navbar.tsx` (lines 17-25)
- **Description**: Scroll event fires continuously without debouncing
- **How to Find**: Scroll page, check console, see excessive log messages

### 33. Resize Event Re-renders
- **Location**: `components/performance-monitor.tsx` (lines 12-26)
- **Description**: Window resize triggers re-renders without debouncing
- **How to Find**: Resize browser window, check console for excessive renders

### 34. API Calls on Mouse Move
- **Location**: `components/hover-tracker.tsx` (lines 8-18)
- **Description**: API called on every mouse movement over hotel cards (PC-specific, doesn't affect touch)
- **How to Find**: Move mouse over hotel cards, check network tab for excessive API calls

### 35. Chart Re-renders Every Second
- **Location**: `app/admin/page.tsx` (lines 18-25)
- **Description**: Admin stats recalculate every second unnecessarily
- **How to Find**: Open admin panel, check console, see "Re-rendering admin stats" every second

### 36. Memory Leak in Performance Monitor
- **Location**: `components/performance-monitor.tsx` (lines 28-47)
- **Description**: Interval not properly cleaned up in all cases
- **How to Find**: Navigate between pages, memory usage increases (check browser task manager)

### 37. Tabs Component Excessive Re-renders
- **Location**: `app/dashboard/page.tsx` (line 71)
- **Description**: Dashboard tabs re-render excessively when switching
- **How to Find**: Switch between tabs rapidly, notice performance degradation

## ADDITIONAL BUGS

### 38. Contact Form Doesn't Work
- **Location**: `app/contact/page.tsx` (lines 24-31)
- **Description**: Form submission doesn't actually send data anywhere
- **How to Find**: Submit contact form, see alert saying "Not really - form doesn't work"

### 39. Fake Map Embed
- **Location**: `app/contact/page.tsx` (lines 208-219)
- **Description**: Map section shows placeholder instead of real map
- **How to Find**: Scroll to bottom of contact page, see fake map placeholder

### 40. Hotel Deletion Not Implemented
- **Location**: `app/admin/page.tsx` (lines 61-64)
- **Description**: Hotels can't actually be deleted, but no proper error shown
- **How to Find**: Try to delete hotel in admin panel, see "not implemented" alert

## How to Report Bugs (Competition Instructions)

For each bug found, please document:
1. **Bug Category** (UI, Logic, API, Security, or Performance)
2. **Exact Location** (page URL and component if possible)
3. **Steps to Reproduce**
4. **Expected vs Actual Behavior**
5. **Screenshot or Video** (if applicable)
6. **Severity Level** (Critical, High, Medium, Low)

## Bug Distribution Summary

- **UI Bugs (PC-Specific)**: 8 bugs (#1-#8)
- **Logic Bugs**: 6 bugs (#9-#14)
- **API/Data Bugs**: 5 bugs (#15-#19)
- **Security Bugs**: 11 bugs (#20-#30)
- **Performance Bugs**: 7 bugs (#31-#37)
- **Additional Bugs**: 3 bugs (#38-#40)

**Total: 40 intentional bugs**

All bugs are safe, non-destructive, and designed for educational purposes in a competition setting.
