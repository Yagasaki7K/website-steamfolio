# Release v1.2

## What's new

- **Frosty Friends theme**: the profile now wears the Steam Winter Sale 2026 Frosty Friends bundle (appid 5612210), with animated avatar (.gif), avatar frame and theme colors served straight from the Steam CDN. It has day and night variants that alternate by the visitor's local time: day from 06:00 to 17:59, night from 18:00 to 05:59, each with its own avatar, frame, background and dominant color.
- **Dynamic seasonal themes**: themes no longer need manual switching or a new deploy. The active theme is picked from the visitor's local date, following the Steam seasonal calendar: Frosty Friends in December and January, Cuttie in February, the Japanese default from March to May and in September, Summer from June to August, Halloween in October and Fire in November. The old commented-out theme constants were removed.
- **Dynamic dominant color**: each theme's dominant color feeds the `--theme` CSS variable, so the scrollbar and every accent detail change automatically together with the theme and with the day/night alternation.
- **Easier GitHub access**: the GitHub API token is now optional. The Authorization header is only sent when a token is configured, and if a configured token is rejected with 401, the profile retries once without authentication and loads the public data instead of breaking. Repository stats now paginate through all public repositories, so total stars and language percentages are correct beyond the first 30 repositories.
- **Dependencies updated**: modules kept current by the automatic dependency update workflow since v1.1.
- **Versioning**: `package.json` now tracks the release version (1.2.0).
