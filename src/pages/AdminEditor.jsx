import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { questions } from "../questions";

// "Jane Doe" becomes "jane-doe-1a2b" (the ending keeps each address unique)
function makeSlug(name, id) {
    const base = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 30).replace(/^-+|-+$/g, "");
    return `${base || "artist"}-${id.slice(0, 4)}`;
}

const blank = {
    slug: "", name: "", about: "", role: "", instagram: "", avatar_url: "", bg_url: "",
    images: Array.from({ length: 5 }, () => ({ url: "", caption: "" })),
    answers: {}, accent: "#7f1d1d",
};

export default function AdminEditor() {
const [userId, setUserId] = useState(null);
const [form, setForm] = useState(null);
const [message, setMessage] = useState("Loading...");
const [uploading, setUploading] = useState(0);
const [questionKey, setQuestionKey] = useState("");

useEffect(() => {
    async function load() {
        const { data: auth } = await supabase.auth.getSession();
        const id = auth.session?.user.id;

        if (!id) return setMessage("Please sign in from the Account page.");

        const admin = await supabase.from("admins").select("user_id").eq("user_id", id).maybeSingle();

        if (!admin.data) return setMessage(admin.error?.message || "This account is not an admin.");

        const { data, error } = await supabase.from("portfolios").select("*").eq("id", id).maybeSingle();

        if (error) return setMessage(error.message);

        // Keep the question already answered, otherwise pick one at random
        const keys = Object.keys(questions);
        const answered = keys.find((key) => data?.answers?.[key]);
        setQuestionKey(answered || keys[Math.floor(Math.random() * keys.length)]);
        setUserId(id);
        setForm(data ? { ...blank, ...data, images: blank.images.map((b, i) => data.images[i] || b) } : blank);
        setMessage("");
    }
    load();
}, []);

const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
const setImage = (i, patch) =>
setForm((f) => ({ ...f, images: f.images.map((img, n) => (n === i ? { ...img, ...patch } : img)) }));

async function upload(file, done) {
if (!file) return;
    setUploading((n) => n + 1);
    setMessage("Uploading...");
    const path = `${userId}/${crypto.randomUUID()}.${file.name.split(".").pop()}`;
    const bucket = supabase.storage.from("portfolios");
    const { error } = await bucket.upload(path, file);
    
    if (!error) done(bucket.getPublicUrl(path).data.publicUrl);
    setMessage(error ? error.message : "Uploaded. Remember to save.");
    setUploading((n) => n - 1);
}

async function save(e) {
    e.preventDefault();
    setMessage("Saving...");
    const slug = form.slug || makeSlug(form.name, userId);
    const { error } = await supabase.from("portfolios").upsert({ ...form, slug, id: userId });
    if (!error) set("slug", slug);
    setMessage(error ? error.message : "Saved!");
}

if (!form) return <p className="p-10 text-center">{message}</p>;
const picker = "image/jpeg,image/png,image/webp";

return (
<form onSubmit={save} className="editor">
    <h1 className="editor-title">Your gallery page</h1>
    <label>Display name
        <input className="field" required value={form.name} onChange={(e) => set("name", e.target.value)} />
    </label>

    <label>About me
        <textarea className="field" rows="4" value={form.about} onChange={(e) => set("about", e.target.value)} />
    </label>

    <label>Team Role(s)
        <input className="field" value={form.role} onChange={(e) => set("role", e.target.value)} />
    </label>

    <label>Instagram (handle or URL)
        <input
            className="field"
            placeholder="@username or https://instagram.com"
            value={form.instagram || ""}
            onChange={(e) => set("instagram", e.target.value)}
        />
    </label>
    
    <label>Profile picture
        <input type="file" accept={picker} onChange={(e) => upload(e.target.files[0], (url) => set("avatar_url", url))} />
        {form.avatar_url && <img src={form.avatar_url} alt="Profile preview" className="thumb" />}
    </label>
    
    <label>Page background image (optional)
    <input type="file" accept={picker} onChange={(e) => upload(e.target.files[0], (url) => set("bg_url", url))} />
    {form.bg_url && (
        <>
        <img src={form.bg_url} alt="Background preview" className="thumb" />
        <button type="button" className="auth-link text-left" onClick={() => set("bg_url", "")}>Remove background</button>
        </>
    )}
    </label>
    
    {form.images.map((img, i) => (
    <fieldset key={i} className="slot">
        <legend>Image {i + 1}</legend>
        <input type="file" accept={picker} aria-label={`Image ${i + 1}`} onChange={(e) => upload(e.target.files[0], (url) => setImage(i, { url }))} />
        {img.url && <img src={img.url} alt="" className="thumb" />}
        <input className="field" placeholder="Caption (optional)" value={img.caption} onChange={(e) => setImage(i, { caption: e.target.value })} />
    </fieldset>
    ))}
    
    <label>{questions[questionKey]} 
        <textarea className="field" placeholder="Refresh for new question" rows="3" required value={form.answers?.[questionKey] || ""} onChange={(e) => set("answers", { [questionKey]: e.target.value })} />
    </label>
    
    <label>Accent colour
        <input type="color" className="block" value={form.accent} onChange={(e) => set("accent", e.target.value)} />
    </label>
    
    <p role="status">{message}</p>
    <button className="auth-button" disabled={uploading > 0}>Save page</button>
    {form.slug && <Link className="underline" to={`/artists/${form.slug}`}>View page (after saving)</Link>}
</form>
);
}
