import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { questions } from "../questions";

function formatInstagram(raw) {
    if (!raw) return null;
    const cleaned = raw.trim();
    if (cleaned.startsWith("http://") || cleaned.startsWith("https://")) {
        const handle = cleaned.replace(/\/+$/, "").split("/").pop();
        return { url: cleaned, label: `@${handle}` };
    }
    const handle = cleaned.replace(/^@+/, "");
    return { url: `https://instagram.com{handle}`, label: `@${handle}` };
}

export default function ArtistPage() {
    const { slug } = useParams();
    const [artist, setArtist] = useState(undefined);

    useEffect(() => {
        setArtist(undefined);
            supabase
            .from("portfolios")
            .select("*")
            .eq("slug", slug)
            .maybeSingle()
            .then(({ data }) => setArtist(data));
    }, [slug]);

    useEffect(() => {
        if (!artist?.bg_url) return;
            document.documentElement.style.setProperty("--page-bg", `url("${artist.bg_url}")`);
            return () => document.documentElement.style.removeProperty("--page-bg");
        }, [artist]);

    if (artist === undefined) {
        return (
            <div className="auth-page">
                <div className="auth-card text-center">Loading...</div>
            </div>
        );
    }

    if (!artist) {
        return (
            <div className="auth-page">
                <div className="auth-card text-center">Page not found.</div>
            </div>
        );
    }

    const hasAnswers = Object.keys(questions).some((key) => artist.answers?.[key]);
    const ig = formatInstagram(artist.instagram);

    return (
        <article
            className="artist"
            style={
            artist.bg_url
            ? { background: `url(${artist.bg_url}) center / cover no-repeat fixed` }
            : undefined}
        >
        
        <header className="hero bg-transparent">
        {artist.avatar_url && (
            <img src={artist.avatar_url} alt={artist.name} className="avatar" />
        )}
        <div className="hero-text">
            <h1
                className="hero-title"
                style={{
                color: "#ffffff",
                borderBottom: `6px solid ${artist.accent || "#7f1d1d"}`,}}
            >
                {artist.name}
            </h1>
            {artist.role && <p className="hero-subtitle text-2xl">{artist.role}</p>}
            {artist.about && (
            <p className="hero-subtitle max-w-2xl whitespace-pre-line">{artist.about}</p>)}
            {ig && (
            <a
                href={ig.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-subtitle mt-4 inline-flex items-center gap-2 hover:opacity-80"
                style={{ textDecorationColor: artist.accent || "#b91c1c" }}>

                <svg
                    xmlns="http://w3.org"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5 shrink-0"
                    aria-hidden="true">

                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>{ig.label}</span>
            </a>
            )}
        </div>
        </header>

            <div className="shots-grid">
            {(artist.images || [])
            .filter((img) => img.url)
            .map((img, i) => (
                <figure key={i}>
                <img src={img.url} alt={img.caption || `Work by ${artist.name}`} />
                {img.caption && (
                    <figcaption className="mt-2 text-left text-sm">{img.caption}</figcaption>
                )}
                </figure>
            ))}
        </div>

        {hasAnswers && (
            <section className="section">
            <div className="mx-auto max-w-2xl text-left">
                <h2
                className="section-title mb-10 text-center"
                style={{ color: artist.accent || "#7f1d1d" }}
                >
                Q&amp;A
                </h2>
                <dl>
                {Object.entries(questions)
                    .filter(([key]) => artist.answers?.[key])
                    .map(([key, question]) => (
                    <div
                        key={key}
                        className="mb-8 border-b border-neutral-200 pb-6 last:border-0"
                    >
                        <dt
                        className="text-xl font-bold"
                        style={{ color: artist.accent || "#7f1d1d" }}
                        >
                        {question}
                    </dt>
                        <dd className="mt-2 whitespace-pre-line">{artist.answers[key]}</dd>
                    </div>
                        ))}
                    </dl>
                </div>
            </section>
        )}
        </article>
    );
}
