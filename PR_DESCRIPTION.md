# PR Title
Fix dashboard UI to match reference design (simple static HTML/CSS)

# Summary
This PR fixes the broken dashboard layout and styling to closely match the provided reference while keeping the implementation simple and review-friendly.

# What Was Broken
- Dashboard structure looked inconsistent compared to the reference.
- Profile area and app grid styling were not aligned with expected spacing and proportions.
- "My Day" section did not reflect the intended empty-state design.

# What I Changed
- Updated only two UI files:
  - index.html
  - src/styles.css
- Rebuilt the page layout with a clean static structure:
  - Left rail
  - Profile card
  - My Day section with empty state
  - App cards grid
- Refined CSS for visual accuracy:
  - Card sizing and spacing
  - Borders and section separation
  - Typography scale and muted text hierarchy
  - Simple handcrafted icon styles for app cards
- Set displayed student name to Aryan.

# Scope Control
- No JavaScript logic changes.
- No additional source files beyond this PR description document.
- No unrelated refactors.

# Testing
- Opened the dashboard and compared against the reference screenshot.
- Verified layout readability at desktop and smaller widths.
- Checked that all app cards render and badge appears on Placement Drives.

# Reviewer Notes
Please focus review on visual parity and layout behavior in:
- index.html
- src/styles.css
