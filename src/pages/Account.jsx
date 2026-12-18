import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import AdminLogin from "../components/AdminLogin";

export default function Account() {
const [session, setSession] = useState(undefined);

useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
        setSession(session);
});

const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, current) => {
    setSession(current);
});

return () => subscription.unsubscribe();
}, []);

if (session === undefined) {
    return (
        <div className="auth-page">
            <div className="auth-card text-center">Loading...</div>
        </div>
    );
}

if (!session) {
return <AdminLogin />;
}

return (
    <div className="auth-page">
        <div className="auth-card">
        <h2 className="auth-title">My Account</h2>
        <p className="text-center break-all">{session.user.email}</p>
        <Link to="/admin" className="auth-button">Go to Admin</Link>
            <button type="button" className="auth-link" onClick={() => supabase.auth.signOut()}>
                Sign Out
            </button>
        </div>
    </div>
);
}
