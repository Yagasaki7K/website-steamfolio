// Dynamic seasonal themes.
//
// The active theme is picked from the visitor's local date and time, so the
// profile changes by itself through the year: no code change or redeploy is
// needed when a period turns. Each theme carries its background, avatar,
// avatar frame and dominant color; the dominant color feeds the `--theme`
// CSS variable, which drives the scrollbar and every accent detail.
//
// Day/night: themes may define `day` and `night` variants. Day is
// 06:00-17:59 local time, night is 18:00-05:59. The Frosty Friends winter
// theme uses both variants from the Steam Winter Sale 2026 profile bundle
// (appid 5612210): itemtype 11 by day, itemtype 16 by night, with avatar,
// frame and colors served straight from the Steam CDN.

export interface ThemeVariant {
    background: string;
    /** Animated profile background (Steam CDN video), when the theme has one. */
    backgroundVideo?: { webm: string; mp4: string; poster: string };
    avatar: string;
    avatarBorder: string;
    /** Dominant color: feeds `--theme` (scrollbar and accents). */
    theme: string;
    /** Page background color behind the artwork: feeds `--background`. */
    backgroundColor: string;
    /** Central container/panel colors: feed the --transparent* variables. */
    panel: string;
    panelLight: string;
    panelHard: string;
}

export interface SeasonalTheme {
    name: string;
    day: ThemeVariant;
    night: ThemeVariant;
}

const DEFAULT_AVATAR =
    "https://avatars.fastly.steamstatic.com/cacaa5fc4f5ba79510ace77029a6fa1a1d7f561e_full.jpg";

// Frosty Friends (Steam Winter Sale 2026, appid 5612210).
// Night: indigo #1b1f3f, magenta #be6dc0/#853d79, plum #6d4676/#4c2c5d.
// Day: the same bundle in daylight, pink-lavender sky over pale snow.
// Backgrounds are the bundle animated profile-background videos from the
// Steam CDN (day Snow Much Fun, night Frosty Friends), with the still
// artwork as poster/fallback under a light theme gradient.
const frostyFriends: SeasonalTheme = {
    name: "Frosty Friends",
    day: {
        background:
            "linear-gradient(180deg, rgba(210, 135, 202, 0.25), rgba(122, 116, 182, 0.45)), url(https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/96ec0795b99e37f66fa9438b653d398e2d59b7a8.jpg)",
        backgroundVideo: {
            webm: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/698a284aa6e184fc45e740e5b24ba6592c1027c3.webm",
            mp4: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/a2ee614c56635671e92a0129647591c1b3f7b3cb.mp4",
            poster: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/96ec0795b99e37f66fa9438b653d398e2d59b7a8.jpg",
        },
        avatar: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/7436343e4c9adeb7c1348a31d86b3172157ae34b.gif",
        avatarBorder:
            "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/070f50bb0b343ff7835f02fedc1781d8a478330c.png",
        theme: "#d287ca",
        backgroundColor: "#655d97",
        panel: "rgba(101, 93, 151, 0.68)",
        panelLight: "rgba(210, 135, 202, 0.32)",
        panelHard: "rgba(76, 44, 93, 0.85)",
    },
    night: {
        background:
            "linear-gradient(180deg, rgba(27, 31, 63, 0.2), rgba(76, 44, 93, 0.55)), url(https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/0b1187e7cf4bf451584458ee322adb0c55070f7b.jpg)",
        backgroundVideo: {
            webm: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/4e5d74b8a2aa49998d04c59d2ec912ee9c108425.webm",
            mp4: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/09d9e8e3287d191b32c7df5e54bb42aedad69b6c.mp4",
            poster: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/0b1187e7cf4bf451584458ee322adb0c55070f7b.jpg",
        },
        avatar: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/ff767d15a87e29bb2dbcbe18300c801e475ce326.gif",
        avatarBorder:
            "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/db50cca1b8d5a25b5f6e033c358d5c27625607ff.png",
        theme: "#be6dc0",
        backgroundColor: "#1b1f3f",
        panel: "rgba(76, 44, 93, 0.72)",
        panelLight: "rgba(190, 109, 192, 0.3)",
        panelHard: "rgba(27, 31, 63, 0.88)",
    },
};

const single = (variant: ThemeVariant): SeasonalTheme => ({
    name: "",
    day: variant,
    night: variant,
});

const cuttie: SeasonalTheme = {
    ...single({
        background: "url(/background-cuttie.gif)",
        avatar: DEFAULT_AVATAR,
        avatarBorder:
            "https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/2855140/4324f3a8e05e1c110fad71443d61c7ba82c4e474.png",
        theme: "#d795af",
        backgroundColor: "#161819",
        panel: "rgba(74, 38, 56, 0.66)",
        panelLight: "rgba(215, 149, 175, 0.28)",
        panelHard: "rgba(43, 20, 34, 0.88)",
    }),
    name: "Cuttie",
};

const japanese: SeasonalTheme = {
    ...single({
        background: "url(/japanese.gif)",
        avatar: DEFAULT_AVATAR,
        avatarBorder:
            "https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/570/c6a479fae8979bc9c1a02378e488e3ce06b52cb1.png",
        theme: "#d795af",
        backgroundColor: "#161819",
        panel: "rgba(36, 28, 38, 0.66)",
        panelLight: "rgba(215, 149, 175, 0.22)",
        panelHard: "rgba(18, 14, 22, 0.88)",
    }),
    name: "Japanese",
};

const summer: SeasonalTheme = {
    ...single({
        background: "url(/background-summer.gif)",
        avatar: DEFAULT_AVATAR,
        avatarBorder:
            "https://shared.fastly.steamstatic.com/community_assets/images/items/4561430/bbeee526d6569be90b601d31c7177cc66f9d9fa0.png",
        theme: "#f2a541",
        backgroundColor: "#161819",
        panel: "rgba(74, 48, 20, 0.66)",
        panelLight: "rgba(242, 165, 65, 0.28)",
        panelHard: "rgba(43, 27, 10, 0.88)",
    }),
    name: "Summer",
};

const halloween: SeasonalTheme = {
    ...single({
        background: "url(/background-halloween.gif)",
        avatar: DEFAULT_AVATAR,
        avatarBorder:
            "https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/2603600/ba1ce3d28ef75329afe4e784b1b6f9fe863cfae4.png",
        theme: "#e07b39",
        backgroundColor: "#161819",
        panel: "rgba(64, 36, 18, 0.7)",
        panelLight: "rgba(224, 123, 57, 0.3)",
        panelHard: "rgba(36, 18, 8, 0.9)",
    }),
    name: "Halloween",
};

const fire: SeasonalTheme = {
    ...single({
        background: "url(/background-winter.gif)",
        avatar: "/avatar-winter.gif",
        avatarBorder:
            "https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/items/322330/beaee5e90d93bfafa5f5f55acb23abfd28ad180c.png",
        theme: "#e4572e",
        backgroundColor: "#161819",
        panel: "rgba(72, 28, 16, 0.7)",
        panelLight: "rgba(228, 87, 46, 0.3)",
        panelHard: "rgba(40, 14, 8, 0.9)",
    }),
    name: "Fire",
};

// Period map, following the Steam seasonal calendar:
// - December and January: Frosty Friends (winter), day/night variants
// - February: Cuttie
// - March to May: Japanese (default)
// - June to August: Summer
// - September: Japanese (default)
// - October: Halloween
// - November: Fire
const themeByMonth: Record<number, SeasonalTheme> = {
    0: frostyFriends,
    1: cuttie,
    2: japanese,
    3: japanese,
    4: japanese,
    5: summer,
    6: summer,
    7: summer,
    8: japanese,
    9: halloween,
    10: fire,
    11: frostyFriends,
};

export function getActiveTheme(now: Date = new Date()): ThemeVariant & { name: string } {
    const theme = themeByMonth[now.getMonth()] ?? japanese;
    const hour = now.getHours();
    const isDay = hour >= 6 && hour < 18;
    return { name: theme.name, ...(isDay ? theme.day : theme.night) };
}
