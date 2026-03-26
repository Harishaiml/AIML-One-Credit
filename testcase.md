# Portfolio Website Test Cases

## 1. Document Info

- Project: Harish Portfolio Website
- App Type: React + Vite Single Page Application
- Hosting: Firebase Hosting
- Version Under Test: `v1.0.0` (update as needed)
- Test Owner: QA / Developer
- Last Updated: 2026-03-26

## 2. Scope

This test case document covers:

- Functional testing
- UI/UX and responsiveness
- Accessibility basics
- Performance checks
- SEO checks
- Security checks
- Cross-browser validation

Out of scope:

- Backend API load testing (no custom backend in current setup)
- Penetration testing at infrastructure level

## 3. Test Environment Matrix

| Env ID | OS | Browser | Device Type | Notes |
|---|---|---|---|---|
| ENV-01 | Windows 11 | Chrome (latest) | Desktop | Primary development environment |
| ENV-02 | Windows 11 | Edge (latest) | Desktop | Chromium compatibility |
| ENV-03 | Android | Chrome (latest) | Mobile | Responsive and touch behavior |
| ENV-04 | iOS | Safari (latest) | Mobile | iOS layout and scrolling |

## 4. Entry and Exit Criteria

### Entry Criteria

- Build passes (`npm run build`)
- Deployment URL available (preview or production)
- Test data ready (valid name/email/message for contact form)

### Exit Criteria

- All Critical and High defects closed
- At least 95% test cases executed
- No broken navigation or major UI regressions

## 5. Test Case Template (Reusable Format)

Use this format for adding new test cases:

```md
### TC-XXX: <Test Title>
- Module: <Module Name>
- Priority: High | Medium | Low
- Type: Functional | UI | UX | Accessibility | Performance | SEO | Security
- Preconditions:
  - <condition 1>
  - <condition 2>
- Steps:
  1. <step 1>
  2. <step 2>
  3. <step 3>
- Expected Result:
  - <expected behavior>
- Actual Result:
  - <fill during execution>
- Status: Pass | Fail | Blocked | Not Run
- Defect ID: <if failed>
```

## 6. Functional Test Cases

### TC-FUN-001: Home Page Loads Successfully
- Module: App Initialization
- Priority: High
- Type: Functional
- Preconditions:
  - App deployed and URL accessible
- Steps:
  1. Open the portfolio URL.
  2. Wait until page rendering completes.
- Expected Result:
  - Hero section loads without JS errors.
  - Navbar and all major sections are visible.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-FUN-002: Navbar Section Navigation
- Module: Navbar
- Priority: High
- Type: Functional
- Preconditions:
  - Portfolio page loaded
- Steps:
  1. Click `About`, `Skills`, `Projects`, `Experience`, and `Contact` in navbar.
  2. Validate smooth scrolling to each section.
- Expected Result:
  - Each link scrolls to correct section ID.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-FUN-003: Mobile Menu Open/Close
- Module: Navbar Mobile
- Priority: High
- Type: Functional
- Preconditions:
  - Mobile viewport (<= 768px)
- Steps:
  1. Tap hamburger icon.
  2. Confirm menu appears.
  3. Tap a menu item.
- Expected Result:
  - Menu opens and closes correctly.
  - Selected section is navigated.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-FUN-004: Hero CTA - View Projects
- Module: Hero Section
- Priority: Medium
- Type: Functional
- Preconditions:
  - Portfolio page loaded
- Steps:
  1. Click `View Projects`.
- Expected Result:
  - Scrolls to Projects section.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-FUN-005: Hero CTA - Download Resume
- Module: Hero Section
- Priority: High
- Type: Functional
- Preconditions:
  - Resume file exists in `public/Harish_CV_new.pdf`
- Steps:
  1. Click `Download Resume`.
- Expected Result:
  - PDF downloads successfully.
  - File is not corrupted.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-FUN-006: Project GitHub Links
- Module: Projects
- Priority: High
- Type: Functional
- Preconditions:
  - Internet available
- Steps:
  1. Click each project `GitHub` button.
- Expected Result:
  - Opens correct GitHub repository URL.
  - No 404 links.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-FUN-007: Contact Form Submit - Valid Data
- Module: Contact Form
- Priority: High
- Type: Functional
- Preconditions:
  - Internet available
- Steps:
  1. Enter valid name, email, and message.
  2. Click `Send Message`.
- Expected Result:
  - Success state/message is shown.
  - Form resets after successful submission.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-FUN-008: Contact Form Validation - Empty Fields
- Module: Contact Form
- Priority: High
- Type: Functional
- Preconditions:
  - Portfolio page loaded
- Steps:
  1. Leave one or more required fields empty.
  2. Attempt to submit.
- Expected Result:
  - Browser validation blocks submit.
  - User sees required-field feedback.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-FUN-009: Contact Form Validation - Invalid Email
- Module: Contact Form
- Priority: Medium
- Type: Functional
- Preconditions:
  - Portfolio page loaded
- Steps:
  1. Enter invalid email format (e.g., `abc@`).
  2. Submit form.
- Expected Result:
  - Email validation prevents submission.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

## 7. UI/UX and Responsive Test Cases

### TC-UI-001: Layout Consistency Across Sections
- Module: Global UI
- Priority: Medium
- Type: UI
- Preconditions:
  - Desktop viewport
- Steps:
  1. Scroll through all sections.
  2. Observe spacing, typography, and card styles.
- Expected Result:
  - Consistent spacing, font hierarchy, and visual style.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-UI-002: Responsive Breakpoints
- Module: Responsive Design
- Priority: High
- Type: UI/UX
- Preconditions:
  - Browser dev tools responsive mode enabled
- Steps:
  1. Test widths: 320px, 375px, 768px, 1024px, 1440px.
  2. Check overflow, clipping, overlapping elements.
- Expected Result:
  - No horizontal scroll.
  - Text and controls are readable and tappable.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-UI-003: Keyboard Navigation
- Module: Accessibility
- Priority: High
- Type: Accessibility
- Preconditions:
  - Use keyboard only
- Steps:
  1. Press `Tab` from top of page.
  2. Continue through all interactive elements.
  3. Press `Enter` on links/buttons.
- Expected Result:
  - Logical tab order.
  - Visible focus indication.
  - Actions trigger correctly.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-UI-004: Screen Reader Labeling (Basic)
- Module: Contact Form
- Priority: High
- Type: Accessibility
- Preconditions:
  - Screen reader enabled (NVDA/VoiceOver)
- Steps:
  1. Navigate to form fields.
  2. Listen to announced labels.
- Expected Result:
  - Each input is correctly announced with associated label.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

## 8. Performance Test Cases

### TC-PERF-001: Initial Load Performance
- Module: App Performance
- Priority: High
- Type: Performance
- Preconditions:
  - Lighthouse available in browser
- Steps:
  1. Run Lighthouse on production URL (mobile + desktop).
- Expected Result:
  - Performance score >= 85.
  - No major render-blocking issues.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-PERF-002: Animation Smoothness
- Module: Motion/Canvas
- Priority: Medium
- Type: Performance
- Preconditions:
  - Mid-range mobile device or CPU throttling enabled
- Steps:
  1. Scroll through page while particle and cursor effects run.
  2. Observe frame drops/jank.
- Expected Result:
  - Smooth interaction without severe stutter.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-PERF-003: Asset Optimization Check
- Module: Images and Static Assets
- Priority: Medium
- Type: Performance
- Preconditions:
  - Network tab open
- Steps:
  1. Reload page with cache disabled.
  2. Check image and JS payload size.
- Expected Result:
  - No unnecessarily large assets.
  - Caching headers present on static assets.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

## 9. SEO Test Cases

### TC-SEO-001: Core Meta Tags
- Module: SEO
- Priority: High
- Type: SEO
- Preconditions:
  - View page source
- Steps:
  1. Verify `title`, `description`, `viewport`, and `author` tags.
- Expected Result:
  - All core meta tags present and relevant.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-SEO-002: Social Meta Tags
- Module: SEO
- Priority: Medium
- Type: SEO
- Preconditions:
  - View page source
- Steps:
  1. Verify Open Graph (`og:*`) and Twitter card tags.
- Expected Result:
  - Social sharing metadata exists and is correct.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-SEO-003: Semantic Structure
- Module: SEO/Accessibility
- Priority: Medium
- Type: SEO
- Preconditions:
  - Inspect rendered HTML
- Steps:
  1. Verify one `h1` and meaningful section hierarchy.
  2. Confirm image `alt` text exists.
- Expected Result:
  - Semantic structure supports crawlability.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-SEO-004: Favicon and Crawl Files
- Module: SEO
- Priority: Low
- Type: SEO
- Preconditions:
  - `public` folder accessible
- Steps:
  1. Verify favicon file path referenced in `index.html` exists.
  2. Verify `robots.txt` and `sitemap.xml` availability.
- Expected Result:
  - No favicon 404.
  - Crawl guidance files available.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

## 10. Security Test Cases

### TC-SEC-001: Frontend Secret Exposure
- Module: Contact Form
- Priority: Critical
- Type: Security
- Preconditions:
  - Source code or browser dev tools available
- Steps:
  1. Inspect frontend JS source.
  2. Search for API keys/tokens.
- Expected Result:
  - No sensitive secrets exposed client-side.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-SEC-002: XSS Input Handling (Basic)
- Module: Contact Form
- Priority: High
- Type: Security
- Preconditions:
  - Contact form available
- Steps:
  1. Enter payload-like text in form fields (e.g., `<script>alert(1)</script>`).
  2. Submit and observe UI behavior.
- Expected Result:
  - Input treated as plain text.
  - No script execution in UI.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

### TC-SEC-003: External Link Safety
- Module: External Links
- Priority: Medium
- Type: Security
- Preconditions:
  - External links available
- Steps:
  1. Inspect links opening in new tab.
  2. Verify `rel="noopener noreferrer"` where `target="_blank"` is used.
- Expected Result:
  - Reverse-tabnabbing protection present.
- Actual Result:
  - 
- Status: Not Run
- Defect ID: 

## 11. Regression Checklist (Quick Run)

- [ ] App loads without blank screen
- [ ] Navbar links navigate to correct sections
- [ ] Mobile menu works
- [ ] Resume download works
- [ ] Project links are valid
- [ ] Contact form success and error states work
- [ ] No horizontal overflow on mobile
- [ ] Keyboard navigation works for major controls
- [ ] No severe performance jank while scrolling
- [ ] SEO tags still present after changes

## 12. Defect Log Format

| Defect ID | Test Case ID | Severity | Summary | Steps to Reproduce | Expected | Actual | Status | Owner |
|---|---|---|---|---|---|---|---|---|
| BUG-001 | TC-XXX | Critical/High/Medium/Low | Short issue title | Step list | Expected behavior | Actual behavior | Open/In Progress/Closed | Name |

## 13. Execution Summary Format

| Metric | Value |
|---|---|
| Total Test Cases |  |
| Executed |  |
| Passed |  |
| Failed |  |
| Blocked |  |
| Not Run |  |
| Pass Rate (%) |  |
| Critical Defects |  |
| High Defects |  |

## 14. Sign-Off

- QA Sign-Off: ____________________
- Dev Sign-Off: ____________________
- Date: ____________________
