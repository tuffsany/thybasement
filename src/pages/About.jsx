import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function Gallery() {
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("portfolios")
      .select("slug,name,avatar_url,accent")
      .order("name")
      .then(({ data }) => {
        setArtists(data || []);
        setLoading(false);
      });
  }, []);

  return (
    <section className="people">
      <h1 className="editor-title">About Us</h1>
      {loading ? (
        <p className="mt-8 text-lg">Loading...</p>
      ) : (
        <div className="people-list">
          {artists.map((a) => (
            <Link
              key={a.slug}
              to={`/artists/${a.slug}`}
              className="people-card"
              style={{ "--accent": a.accent || "#b91c1c" }}
            >
              {a.avatar_url ? (
                <img src={a.avatar_url} alt={a.name} className="avatar" />
              ) : (
                <div className="avatar flex items-center justify-center bg-black/80 text-sm">
                  No Photo
                </div>
              )}
              <span>{a.name}</span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
