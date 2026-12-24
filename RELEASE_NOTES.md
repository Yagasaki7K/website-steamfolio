# Release v1.2

## What's new

- **Frosty Friends theme**: the profile now wears the Steam Winter Sale 2026 Frosty Friends bundle (appid 5612210), with animated avatar (.gif), avatar frame and theme colors served straight from the Steam CDN. It has day and night variants that alternate by the visitor's local time: day from 06:00 to 17:59, night from 18:00 to 05:59, each with its own avatar, frame, background and dominant color.
- **Animated background**: the day and night backgrounds are the original animated Steam profile backgrounds, served as WebM video with an MP4 fallback straight from the Steam CDN, playing as a full-screen muted loop behind the profile and switching automatically with the day/night alternation.
- **Dynamic seasonal themes**: themes no longer need manual switching or a new deploy. The active theme is picked from the visitor's local date, following the Steam seasonal calendar: Frosty Friends in December and January, Cuttie in February, the Japanese default from March to May and in September, Summer from June to August, Halloween in October and Fire in November. The old commented-out theme constants were removed.
- **Dynamic dominant color**: each theme's dominant color feeds the `--theme` CSS variable, so the scrollbar and every accent detail change automatically together with the theme and with the day/night alternation.
- **Themed central container**: the central information container, panels, sidebar and borders now follow the active theme's colors instead of staying black, with plum and indigo tones at night and lavender and pink during the day in the Frosty Friends theme, and tinted panels in the other seasonal themes.
- **Technologies limited to two rows**: the technologies grid now shows at most two rows of icons, with the overflow cleanly cut off so the layout stays compact.
- **New footer**: the footer now reads © 2024 - 2026 - Steamfolio - Powered by Anderson "Yagasaki" Marlon - v1.2, in a slightly smaller font.
- **Easier GitHub access**: the GitHub API token is now optional. The Authorization header is only sent when a token is configured, and if a configured token is rejected with 401, the profile retries once without authentication and loads the public data instead of breaking. Repository stats now paginate through all public repositories, so total stars and language percentages are correct beyond the first 30 repositories.
- **Dependencies updated**: modules kept current by the automatic dependency update workflow since v1.1.
- **Versioning**: `package.json` now tracks the release version (1.2.0).
