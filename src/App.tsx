import { useEffect, useState } from "react";
import SteamDetails from "./steamDetails";
import { getLevelByGPQ } from "./utils/getLevelByGPQ";
import { getActiveTheme } from "./themes";
import axios from "axios";
import { toast } from "sonner";

interface Article {
    title: string;
    link: string;
    pubDate: Date;
    description: string;
}

interface UserGitHub {
    login: string;
    id: number;
    node_id: string;
    avatar_url: string;
    gravatar_id: string;
    url: string;
    html_url: string;
    followers_url: string;
    following_url: string;
    gists_url: string;
    starred_url: string;
    subscriptions_url: string;
    organizations_url: string;
    repos_url: string;
    events_url: string;
    received_events_url: string;
    type: string;
    site_admin: boolean;
    name: string;
    company: string;
    blog: string;
    location: string;
    email: string | null;
    hireable: boolean;
    bio: string;
    twitter_username: string;
    public_repos: number;
    public_gists: number;
    followers: number;
    following: number;
    created_at: string;
    updated_at: string;
}

interface Repo {
    stargazers_count: number;
    language: string;
}

interface LanguagePercentage {
    name: string;
    percentage: string;
}

interface UserRepos {
    repos: Repo[];
    totalStars: number;
    totalCommits: number;
    language: LanguagePercentage;
}

const userGitHub = "Yagasaki7K";

const fetchData = async (
    setUserInfo: (userInfo: UserGitHub) => void,
    setUserRepos: (userRepos: UserRepos) => void,
    github_api_key: string,
    setLoading: (loading: boolean) => void,
) => {
    setLoading(true);
    const slowToast = setTimeout(() => {
        toast.loading("GitHub is taking a while to respond...", { id: "github-slow" });
    }, 4000);
    // Only send the Authorization header when a token is configured:
    // an empty/invalid Bearer token makes the GitHub API return 401.
    const headers: Record<string, string> = github_api_key ? { Authorization: `Bearer ${github_api_key}` } : {};

    // If the configured token is invalid/expired, the GitHub API returns 401.
    // Retry once without authentication (public data, lower rate limit)
    // instead of leaving the profile without data.
    const getGitHub = async <T,>(url: string, config: { headers?: Record<string, string>; params?: Record<string, unknown> } = {}) => {
        try {
            return await axios.get<T>(url, config);
        } catch (error) {
            if (axios.isAxiosError(error) && error.response?.status === 401 && config.headers?.Authorization) {
                toast.warning("The GitHub token was rejected (401). Loading public data without authentication.", { id: "github-401" });
                const { Authorization: _rejected, ...publicHeaders } = config.headers;
                return axios.get<T>(url, { ...config, headers: publicHeaders });
            }
            throw error;
        }
    };
    try {
        // Fetch user information
        const userResponse = await getGitHub<UserGitHub>("https://api.github.com/users/" + userGitHub, {
            headers,
        });
        setUserInfo(userResponse.data);
        console.log("User Info", userResponse.data);

        // Fetch ALL public repositories of the user (the API paginates:
        // without this, only the first 30 repos were counted and the
        // total stars / language stats came out wrong)
        const repos: Repo[] = [];
        for (let page = 1; ; page++) {
            const reposResponse = await getGitHub<Repo[]>("https://api.github.com/users/" + userGitHub + "/repos?sort=updated", {
                headers,
                params: { type: "public", per_page: 100, page },
            });
            repos.push(...reposResponse.data);
            if (reposResponse.data.length < 100) break;
        }

        // Fetch commits of all repositories of the user
        const commitsResponse = await getGitHub<{ total_count: number }>(`https://api.github.com/search/commits?q=${encodeURIComponent(`author:${userGitHub} is:merge`)}`, {
            headers: {
                ...headers,
                Accept: "application/vnd.github.cloak-preview",
            },
        });
        const totalCommits = commitsResponse.data.total_count;

        // Calculate total stars received
        const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);

        // Calculate percentage of the most used language
        const languages: { [key: string]: number } = repos.reduce(
            (acc, repo) => {
                if (repo.language) {
                    acc[repo.language] = acc[repo.language] ? acc[repo.language] + 1 : 1;
                }
                return acc;
            },
            {} as { [key: string]: number },
        );
        const totalRepos = repos.length;
        const languagePercentageArray: LanguagePercentage[] = [];
        for (const language in languages) {
            const percentage = ((languages[language] / totalRepos) * 100).toFixed(2);
            languagePercentageArray.push({
                name: language,
                percentage: `${percentage}%`,
            });
        }

        languagePercentageArray.sort((a, b) => parseFloat(b.percentage) - parseFloat(a.percentage));

        setUserRepos({
            repos,
            totalStars,
            totalCommits,
            language: languagePercentageArray[0],
        });
    } catch (error) {
        console.error("Error fetching data:", error);
        toast.error("Could not load GitHub data. Showing the static profile instead.", { id: "github-error" });
    } finally {
        clearTimeout(slowToast);
        toast.dismiss("github-slow");
    }
    setLoading(false);
};

function App() {
    const [userInfo, setUserInfo] = useState<UserGitHub | undefined>();
    const [userRepos, setUserRepos] = useState<UserRepos | undefined>();
    const [loading, setLoading] = useState(true);

    // Seasonal theme: dominant color drives --theme (scrollbar and accents)
    // and --background, switching by period and by day/night local time.
    const [theme, setTheme] = useState(getActiveTheme);

    useEffect(() => {
        const apply = () => {
            const active = getActiveTheme();
            setTheme(active);
            document.documentElement.style.setProperty("--theme", active.theme);
            document.documentElement.style.setProperty("--background", active.backgroundColor);
            document.documentElement.style.setProperty("--transparent", active.panel);
            document.documentElement.style.setProperty("--transparent-light", active.panelLight);
            document.documentElement.style.setProperty("--transparent-hard", active.panelHard);
        };
        apply();
        const timer = setInterval(apply, 60_000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const githubApiKey = import.meta.env.VITE_GITHUB_API_KEY || "";
        fetchData(setUserInfo, setUserRepos, githubApiKey, setLoading);
    }, []);

    // ARTIGO DE BLOG - CONSUMINNDO UM XML - COMENTE SE NÃO QUISER USAR NO SEU PROJETO
    const [articles, setArticles] = useState<Article[]>([]);

    // ARTIGO DE BLOG - CONSUMINNDO UM XML - COMENTE SE NÃO QUISER USAR NO SEU PROJETO
    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const response = await fetch("https://yagasaki.vercel.app/rss.xml"); // Substitua pela URL real
                const xmlData = await response.text();

                // Usando DOMParser para analisar o XML no navegador
                const parser = new DOMParser();
                const xmlDoc = parser.parseFromString(xmlData, "application/xml");

                // Acessando os itens do feed RSS
                const items = xmlDoc.getElementsByTagName("item");
                const fetchedArticles: Article[] = [];

                for (let i = 0; i < items.length; i++) {
                    const item = items[i];

                    const title = item.getElementsByTagName("title")[0]?.textContent || "";
                    const link = item.getElementsByTagName("link")[0]?.textContent || "";
                    const pubDateText = item.getElementsByTagName("pubDate")[0]?.textContent;
                    const pubDate = pubDateText ? new Date(pubDateText) : new Date();
                    const description = item.getElementsByTagName("description")[0]?.textContent || "";

                    fetchedArticles.push({ title, link, pubDate, description });
                }

                // Ordena os artigos por data (mais recente primeiro)
                fetchedArticles.sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

                // Seleciona os cinco artigos mais recentes
                setArticles(fetchedArticles.slice(0, 5));
            } catch (error) {
                console.error("Erro ao processar o arquivo XML:", error);
                toast.error("Could not load the latest articles. Showing the static list instead.", { id: "rss-error" });
            }
        };

        fetchArticles();
    }, []);

    const subnick = 'Anderson "Yagasaki" Marlon';

    const avatarBorder = theme.avatarBorder;

    const flag = "br";

    // Year of your birthday
    const birthday = 1997;

    // since your are developer
    const sinceExperience = 2020;
    const infoSubTitle = "net runner and hikikomori.";

    const badgeTitle = "Software Engineer";
    const badgeEXP = "12,649";
    const badgeIcon = "https://community.cloudflare.steamstatic.com/public/images/badges/30_steamawardnominations/level04_80.png";
    // Default
    // const badgeIcon = "/badge_icon.png";

    const twitterLink = "https://twitter.com/" + userGitHub;
    const awardIconLink = "https://yagasaki.dev/about#awards";
    // Default
    // const awardIconLink = "/award_icon.svg";
    const perfilIconLink = "https://yagasaki.dev/about";

    const fixedAvatar = theme.avatar;
    const nickname = userInfo?.name;
    const location = userInfo?.location;
    const infoTitle = userInfo?.bio;
    const githubLink = "https://github.com/" + userGitHub;

    console.log(userRepos, userInfo);

    return (
        <SteamDetails>
            <div className="background" style={{ backgroundImage: theme.background }}>
                {theme.backgroundVideo && (
                    <video
                        key={theme.backgroundVideo.webm}
                        autoPlay
                        muted
                        loop
                        playsInline
                        poster={theme.backgroundVideo.poster}
                        aria-hidden="true"
                    >
                        <source src={theme.backgroundVideo.webm} type="video/webm" />
                        <source src={theme.backgroundVideo.mp4} type="video/mp4" />
                    </video>
                )}
            </div>

            <div className="content">
                <div className="header">
                    <div className="avatar">
                        <img src={fixedAvatar} alt="" />
                        <img className="border" src={avatarBorder} alt="" />
                    </div>

                    <div className="nickname">
                        <h2>{loading || !nickname ? <span className="skeleton skeleton-nickname" aria-hidden="true" /> : nickname}</h2>

                        <div className="subnick">
                            <p>{subnick}</p>
                            <p className="city">
                                <img src={"https://community.cloudflare.steamstatic.com/public/images/countryflags/" + flag + ".gif"} />{" "}
                                {loading || !location ? <span className="skeleton skeleton-location" aria-hidden="true" /> : location}
                            </p>
                        </div>

                        <div className="info">
                            <p>{loading || !infoTitle ? <span className="skeleton skeleton-bio" aria-hidden="true" /> : infoTitle}</p>
                            <i>{infoSubTitle}</i>
                            <a href={githubLink}>View more info</a>
                        </div>
                    </div>

                    <div className="level">
                        <h2>
                            Nível <span>{new Date().getFullYear() - birthday}</span>
                        </h2>

                        <div className="badge">
                            <div className="leftContent">
                                <img src={badgeIcon} alt="BadgeIcon" />
                            </div>

                            <div className="rightContent">
                                <h4>{badgeTitle}</h4>
                                <p>{badgeEXP} XP</p>
                            </div>
                        </div>

                        <div className="buttons">
                            <button onClick={() => (window.location.href = twitterLink)}>Send Friend Request</button>
                            <a href={awardIconLink} target="_blank" rel="noreferrer">
                                <img className="award" src="award_icon.svg" alt="" />
                            </a>
                            <a href={perfilIconLink} target="_blank" rel="noreferrer">
                                <img className="avatar" src="equipped_items_icon.svg" alt="" />
                            </a>
                            <button onClick={() => (window.location.href = githubLink)}>...</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="body">
                <div className="subgroups">
                    <div className="group">
                        <h3>About</h3>
                        <p>
                            <img src="https://github.com/tairosonloa/tairosonloa/blob/main/assets/wave.gif?raw=true" width="15px" /> Hi, I'm{" "}
                            <b>Anderson Marlon</b>, AKA <strong>Yagasaki</strong>, I'm Software Engineer and CTO @ Engide and Founder and
                            Community Manager @ KalifyInc. Feel free to enjoy to my open source community or search me in X @ Yagasaki7K.
                        </p>

                        <h3>Technologies</h3>
                        <div className="groupDetails">
                            <div className="badges">
                                <img src="/js.png" alt="Javascript" title="Javascript" />
                                <img src="/ts.png" alt="Typescript" title="Typescript" />
                                <img src="https://yagasaki.vercel.app/stack/python.svg" alt="Python" title="Python" />
                                <img src="/reactjs.png" alt="React" title="React" />
                                <img src="https://yagasaki.vercel.app/stack/next-light.png" alt="Next.js" title="Next.js" />
                                <img src="https://yagasaki.vercel.app/stack/vite.png" alt="Vite" title="Vite" />
                                <img src="/nodejs.png" alt="NodeJS" title="NodeJS" />
                                <img src="/bun.png" alt="Bun" title="Bun" />
                                <img src="/nestjs.png" alt="NestJS" title="NestJS" />
                                <img src="https://yagasaki.vercel.app/stack/express.png" alt="Express" title="Express" />
                                <img src="https://yagasaki.vercel.app/stack/go.png" alt="Go" title="Go" />
                                <img src="https://yagasaki.vercel.app/stack/supabase.webp" alt="Supabase" title="Supabase" />
                                <img src="/firebase.png" alt="Firebase" title="Firebase" />
                                <img src="https://yagasaki.vercel.app/stack/mysql.svg" alt="MySQL" title="MySQL" />
                                <img src="https://yagasaki.vercel.app/stack/mongodb.svg" alt="MongoDB" title="MongoDB" />
                                <img src="https://yagasaki.vercel.app/stack/stripe.webp" alt="Stripe" title="Stripe" />
                                <img src="https://yagasaki.vercel.app/stack/whatsapp.webp" alt="WhatsApp API" title="WhatsApp API" />
                                <img src="https://yagasaki.vercel.app/stack/swagger.png" alt="Swagger" title="Swagger" />
                                <button title="See more on Github" onClick={() => (window.location.href = githubLink)}>
                                    +5
                                </button>
                            </div>
                        </div>

                        {/* Você não precisa copiar esse método, já que estou apenas consumindo um arquivo XML para ler os artigos do meu site */}
                        {/* Mas caso queira, remova o comentário abaixo dele e utilize de forma estática*/}

                        {/* CONSUMINNDO DO useEffect - COMENTE SE NÃO QUISER USAR NO SEU PROJETO */}
                        <h3>Latest Articles on my Blog (PT-BR)</h3>
                        {articles && articles.length > 0 ? (
                            <div className="groupDetails">
                                {articles.map((article, index) => (
                                    <span key={index}>
                                        <a href={article.link} target="_blank" rel="noreferrer">
                                            × {article.title}
                                        </a>
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <div className="groupDetails">
                                <span>
                                    <a
                                        href="https://yagasaki.vercel.app/artigo/o-guia-completo-para-desenvolvedores-fullstack-em-2026"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        × O Guia Completo para Desenvolvedores Fullstack em 2026
                                    </a>
                                </span>
                                <span>
                                    <a
                                        href="https://yagasaki.vercel.app/artigo/tutorial-javascript-do-zero-ao-hero-sua-jornada-completa"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        × Tutorial Javascript do Zero ao Hero - Sua Jornada Completa
                                    </a>
                                </span>
                                <span>
                                    <a
                                        href="https://yagasaki.vercel.app/artigo/construindo-sua-operacao-saas-do-zero"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        × Construindo sua Operação SaaS do Zero
                                    </a>
                                </span>
                                <span>
                                    <a
                                        href="https://yagasaki.vercel.app/artigo/inteligencia-artificial-um-guia-completo-claro-e-sem-mistificacao-para-todos"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        × Inteligência Artificial - um guia completo, claro e sem mistificação para todos
                                    </a>
                                </span>
                                <span>
                                    <a
                                        href="https://yagasaki.vercel.app/artigo/dominando-rest-de-verdade-o-guia-rapido-que-todo-dev-precisa-salvar"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        × Dominando REST de Verdade - O Guia Rápido que Todo Dev Precisa Salvar
                                    </a>
                                </span>
                            </div>
                        )}

                        {/* <h3>Latest Articles on my Blog (PT-BR)</h3>
                            <div className="groupDetails">
                                <a href="https://yagasaki.dev/search/" target="_blank" rel="noreferrer">× Como atualizar seu README do Github com as últimas publicações de Blog ou Dev.to</a>
                                <a href="https://yagasaki.dev/search/" target="_blank" rel="noreferrer">× Fazendo deploy da sua aplicação Web na Vercel</a>
                                <a href="https://yagasaki.dev/search/" target="_blank" rel="noreferrer">× Análise do Arc Browser, meu substituto do Google Chrome</a>
                                <a href="https://yagasaki.dev/search/" target="_blank" rel="noreferrer">× TypeScript - Types vs. Interfaces e qual usar escolher no próximo projeto?</a>
                            </div> */}
                    </div>
                </div>
                <div className="sidebar">
                    <h2>Currently Online</h2>

                    <div className="links">
                        <a href="">
                            Badges <span>87</span>
                        </a>

                        <div className="badges">
                            <img src="/js.png" alt="BadgeIcon" title="Node Developer" />
                            <img src="/ts.png" alt="BadgeIcon" title="Typescript Developer" />

                            <img
                                src={
                                    "https://community.cloudflare.steamstatic.com/public/images/badges/02_years/steamyears" +
                                    (new Date().getFullYear() - sinceExperience) +
                                    "_54.png"
                                }
                                alt="BadgeIcon"
                                title="Years of Experience"
                            />

                            {loading || userRepos?.totalCommits === undefined ? <span className="skeleton skeleton-badge" aria-hidden="true" /> : getLevelByGPQ(userRepos.totalCommits)}
                        </div>

                        <a href={githubLink} target="_blank" rel="noreferrer">
                            Public Repositories <span>{loading || userInfo?.public_repos === undefined ? <span className="skeleton skeleton-count" aria-hidden="true" /> : userInfo?.public_repos}</span>
                        </a>
                        <a href={githubLink} target="_blank" rel="noreferrer">
                            Total Stars <span>{loading || userRepos?.totalStars === undefined ? <span className="skeleton skeleton-count" aria-hidden="true" /> : userRepos?.totalStars}</span>
                        </a>
                        <a href={githubLink} target="_blank" rel="noreferrer">
                            Following <span>{loading || userInfo?.following === undefined ? <span className="skeleton skeleton-count" aria-hidden="true" /> : userInfo?.following}</span>
                        </a>
                        <a href={githubLink} target="_blank" rel="noreferrer">
                            Followers <span>{loading || userInfo?.followers === undefined ? <span className="skeleton skeleton-count" aria-hidden="true" /> : userInfo?.followers}</span>
                        </a>

                        <h2 className="title">Top Repositories</h2>

                        <div className="links">
                            <a href="https://github.com/Yagasaki7K/website-steamfolio" className="link" target="_blank" rel="noreferrer">
                                {">"} steamfolio
                            </a>
                            <a href="https://github.com/Yagasaki7K/website-onigirihardcore" className="link" target="_blank" rel="noreferrer">
                                {">"} onigirihardcore
                            </a>
                            <a href="https://github.com/Yagasaki7K/website-essentials" className="link" target="_blank" rel="noreferrer">
                                {">"} essentials
                            </a>
                            <a href="https://github.com/Yagasaki7K/website-empreguei" className="link" target="_blank" rel="noreferrer">
                                {">"} feature/liquid-glass
                            </a>
                            <a href="https://github.com/Yagasaki7K/website-findyourpet" className="link" target="_blank" rel="noreferrer">
                                {">"} findyourpet
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className="copyright">
                <a href="https://github.com/Yagasaki7K" target="_blank" rel="noreferrer">
                    © 2024 - 2026 - Steamfolio - Powered by Anderson "Yagasaki" Marlon - v1.2
                </a>
            </div>
        </SteamDetails>
    );
}

export default App;
