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
    avatar: string;
    avatarBorder: string;
    /** Dominant color: feeds `--theme` (scrollbar and accents). */
    theme: string;
    /** Page background color behind the artwork: feeds `--background`. */
    backgroundColor: string;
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
// The full profile-background asset is not exposed by the preview page, so
// the background uses the bundle artwork from the Steam CDN over a gradient
// built from the sampled theme colors.
const frostyFriends: SeasonalTheme = {
    name: "Frosty Friends",
    day: {
        background:
            "linear-gradient(180deg, rgba(210, 135, 202, 0.55), rgba(122, 116, 182, 0.75)), url(https://cdn.fastly.steamstatic.com/community_assets/images/items/5612210/05b1b04a97c1b4b3ce6d0efc6ec1ad9c4a4cbfb6.jpg)",
        avatar: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/7436343e4c9adeb7c1348a31d86b3172157ae34b.gif",
        avatarBorder:
            "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/070f50bb0b343ff7835f02fedc1781d8a478330c.png",
        theme: "#d287ca",
        backgroundColor: "#655d97",
    },
    night: {
        background:
            "linear-gradient(180deg, rgba(27, 31, 63, 0.45), rgba(76, 44, 93, 0.8)), url(https://cdn.fastly.steamstatic.com/community_assets/images/items/5612210/05b1b04a97c1b4b3ce6d0efc6ec1ad9c4a4cbfb6.jpg)",
        avatar: "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/ff767d15a87e29bb2dbcbe18300c801e475ce326.gif",
        avatarBorder:
            "https://shared.fastly.steamstatic.com/community_assets/images/items/5612210/db50cca1b8d5a25b5f6e033c358d5c27625607ff.png",
        theme: "#be6dc0",
        backgroundColor: "#1b1f3f",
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
