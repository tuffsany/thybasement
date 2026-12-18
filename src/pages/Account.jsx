import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import AdminLogin from "../components/AdminLogin";

export default function Account() {
const [session, setSession] = useState(undefined);
const [isAdmin, setIsAdmin] = useState(false);
const [checkingAdmin, setCheckingAdmin] = useState(true);

useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
    setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, current) => {
    setSession(current);
    });

    return () => subscription.unsubscribe();
}, []);

useEffect(() => {
    if (!session?.user?.id) {
    setIsAdmin(false);
    setCheckingAdmin(false);
    return;
    }

    setCheckingAdmin(true);
    supabase
    .from('admins')
    .select('user_id')
    .eq('user_id', session.user.id)
    .maybeSingle()
    .then(({ data }) => {
        setIsAdmin(!!data);
        setCheckingAdmin(false);
    });
}, [session]);

if (session === undefined || (session && checkingAdmin)) {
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

        {isAdmin ? (
        <Link to="/admin" className="auth-button">Go to Admin</Link>
        ) : (
        <p className="text-center text-sm text-gray-500">Standard Member Account</p>
        )}

        <button type="button" className="auth-link" onClick={() => supabase.auth.signOut()}>
        Sign Out
        </button>
    </div>
    </div>
);
}
