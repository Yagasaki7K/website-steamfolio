import styled from "styled-components";

const SteamDetails = styled.div`
    .skeleton {
        display: inline-block;
        border-radius: 4px;
        background: linear-gradient(90deg, rgba(255, 255, 255, 0.08) 25%, rgba(255, 255, 255, 0.22) 50%, rgba(255, 255, 255, 0.08) 75%);
        background-size: 200% 100%;
        animation: skeleton-shimmer 1.4s ease-in-out infinite;
        vertical-align: middle;
    }

    @keyframes skeleton-shimmer {
        0% {
            background-position: 200% 0;
        }
        100% {
            background-position: -200% 0;
        }
    }

    .skeleton-nickname {
        width: 14rem;
        height: 2rem;
    }

    .skeleton-location {
        width: 8rem;
        height: 0.9rem;
    }

    .skeleton-bio {
        width: 16rem;
        max-width: 100%;
        height: 1.1rem;
    }

    .skeleton-count {
        width: 3rem;
        height: 1.6rem;
    }

    .skeleton-badge {
        width: 3.5rem;
        height: 3.5rem;
        margin-right: 1rem;
    }

    .background {
        width: 100%;
        height: 100vh;
        position: fixed;
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
        content: "";
        z-index: -1;
        overflow: hidden;

        video {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
            display: block;
        }
    }

    .content {
        height: 16rem;
        width: 61rem;
        margin: 0 auto;
        display: flex;
        content: "";
        background: var(--transparent);
        color: var(--white);
        font-family: "Motiva Sans", sans-serif;
        padding: 2rem;

        .header {
            display: flex;

            .avatar {
                width: 11rem;
                height: 11rem;

                img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                .border {
                    width: 13rem;
                    height: 13rem;
                    position: absolute;
                    margin-left: -12rem;
                    margin-top: -1rem;
                }
            }

            .nickname {
                line-height: 40px;
                color: var(--white);
                padding: 0 2rem;
                width: 25rem;

                h2 {
                    font-weight: 100;
                    font-family: "Motiva Sans", sans-serif;
                    margin-top: -0.3rem;
                    max-width: 23.125rem;
                }

                .subnick {
                    display: flex;
                    color: var(--gray);
                    font-size: 14px;
                    margin-top: -0.5rem;
                    align-items: center;
                    text-align: center;

                    .city {
                        margin-left: 0.7rem;
                        white-space: nowrap;
                        overflow: hidden;
                        text-overflow: ellipsis;
                    }
                }

                .info {
                    display: flex;
                    flex-direction: column;
                    max-width: 300px;

                    p,
                    i {
                        line-height: 23px;
                    }

                    p {
                        color: var(--theme);
                        font-size: 18px;
                    }

                    i {
                        color: var(--gray);
                        font-size: 15px;
                    }

                    a {
                        color: var(--white);
                        font-size: 14px;
                        text-decoration: none;

                        &:hover {
                            color: var(--theme);
                        }
                    }
                }
            }

            .level {
                margin: 0.5rem 0 0 1.5rem;
                width: 17rem;

                h2 {
                    font-weight: 100;

                    span {
                        border: 2px solid var(--theme);
                        border-radius: 50px;
                        padding: 0.3rem;
                        font-size: 18px;
                    }
                }

                .badge {
                    margin: 1.1rem 0 1.1rem 0;
                    padding: 0.5rem;
                    display: flex;
                    align-items: center;
                    background: var(--transparent-light);
                    backdrop-filter: blur(20px);
                    width: 99%;

                    .leftContent {
                        img {
                            width: 3.5rem;
                            height: 3.5rem;
                            object-fit: cover;
                        }
                    }

                    .rightContent {
                        display: flex;
                        flex-direction: column;
                        margin-left: 1rem;

                        h4 {
                            font-weight: 100;
                            font-size: 14px;
                        }

                        p {
                            font-size: 14px;
                        }
                    }
                }

                .buttons {
                    margin-top: 0.5rem;
                    display: flex;
                    align-items: center;

                    button {
                        background: var(--transparent);
                        color: var(--gray);
                        padding: 0.5rem 0.6rem;
                        border: none;
                        margin-top: -4px;
                        margin-right: 0.3rem;
                        font-size: 15px;
                        cursor: pointer;
                        transition: 0.5s;

                        &:hover {
                            background: var(--transparent-hard);
                            color: var(--white);
                        }
                    }

                    .award,
                    .avatar {
                        padding: 0.3rem;
                        margin-right: 0.3rem;
                        background: var(--transparent);
                    }

                    .award {
                        width: 1.5rem;
                        height: 2rem;
                    }

                    .avatar {
                        width: 2rem;
                        height: 2rem;
                    }
                }
            }
        }
    }

    .body {
        width: 61rem;
        margin: 0 auto;
        display: flex;
        flex-direction: row;
        align-items: stretch;
        content: "";
        background: var(--transparent);
        color: var(--white);
        font-family: "Motiva Sans", sans-serif;
        padding: 0rem 1rem;
        margin-bottom: 1rem;

        .subgroups {
            display: flex;
            flex-direction: column;
            max-width: 65%;
            padding-right: 1rem;
            margin-top: -1rem;

            .group {
                padding: 1rem 0;

                h3,
                p,
                .groupDetails {
                    padding: 1rem;
                    width: 100%;
                    backdrop-filter: blur(20px);
                    font-weight: 100;
                }

                h3 {
                    background: var(--transparent-light);

                    border-radius: 7px 7px 0 0;
                }

                p {
                    background: var(--transparent);
                    border-radius: 0 0 7px 7px;
                    margin-bottom: 1rem;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    display: -webkit-box;
                    -webkit-line-clamp: 6;
                    -webkit-box-orient: vertical;
                }

                .groupDetails {
                    display: flex;
                    flex-direction: column;
                    background: var(--transparent);
                    margin-bottom: 1rem;

                    span {
                        margin: 0.65rem 0;
                        overflow-wrap: break-word;

                        a {
                            color: var(--white);
                            text-decoration: none;
                            font-size: 1rem;

                            &:hover {
                                color: var(--theme);
                                text-decoration: underline;
                            }
                        }
                    }

                    .badges {
                        padding: 1rem;
                        background: var(--transparent-hard);
                        border-radius: 7px;
                        display: grid;
                        grid-template-columns: repeat(auto-fill, 3.5rem);
                        grid-template-rows: repeat(2, 3.5rem);
                        grid-auto-rows: 0;
                        max-height: calc(2 * 3.5rem + 0.75rem + 2rem);
                        overflow: hidden;
                        gap: 0.75rem;
                        justify-content: space-between;

                        img {
                            width: 3.5rem;
                            height: 3.5rem;
                            margin: 0;
                            border: 1px solid var(--gray);
                            transition: 1s;
                            object-fit: cover;

                            &:hover {
                                cursor: pointer;
                                filter: brightness(50%);
                            }
                        }

                        button {
                            width: 3.5rem;
                            height: 3.5rem;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            margin: 0;
                            transition: 1s;
                            background: var(--transparent);
                            backdrop-filter: blur(20px);
                            color: var(--white);
                            font-size: 1.2rem;
                            font-family: "Motiva Sans", sans-serif;
                            border: 1px solid var(--gray);

                            &:hover {
                                cursor: pointer;
                                filter: brightness(50%);
                            }
                        }
                    }
                }
            }
        }

        .sidebar {
            width: 40%;
            background-color: var(--transparent);
            backdrop-filter: blur(20px);
            padding: 1rem;

            h2 {
                font-weight: 100;
                font-family: "Motiva Sans", sans-serif;
                color: var(--theme);
            }

            .title {
                margin: 1rem 0;
            }

            .links {
                display: flex;
                flex-direction: column;
                padding: 0;

                .link {
                    &:hover {
                        color: var(--gray);
                    }
                }

                a {
                    padding: 0.7rem 0;
                    text-decoration: none;
                    color: var(--white);
                    font-size: 18px;
                    font-weight: 100;

                    span {
                        margin-left: 5px;
                        font-family: "Motiva Sans", sans-serif;
                        font-weight: 100;
                        color: var(--gray);
                        font-size: 30px;
                    }
                }

                .badges {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;

                    img {
                        width: 3.5rem;
                        height: 3.5rem;
                        object-fit: cover;
                        margin-right: 1rem;
                        cursor: pointer;
                    }

                    .level {
                        width: 3.5rem;
                        height: 3.5rem;
                    }
                }
            }
        }
    }

    .copyright {
        display: flex;
        justify-content: center;

        a {
            text-decoration: none;
            color: var(--white);
            font-family: "Motiva Sans", sans-serif;
            font-weight: 100;
            font-size: 0.85rem;
            margin-bottom: 1rem;
        }
    }
`;

export default SteamDetails;
