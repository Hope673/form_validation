import { Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { useEffect, useState } from 'react';
import useRefreshToken from '../hooks/useRefreshToken';

const PersistLogin = () => {
    const refresh = useRefreshToken();
    const { auth } = useAuth();
    const [persist] = useState(JSON.parse(localStorage.getItem('persist')) || false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const verifyRefreshToken = async () => {
            try {
                await refresh();
            } catch (err) {
                console.error(err);
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        if (!auth?.accessToken && persist) {
            verifyRefreshToken();
        } else {
            setIsLoading(false);
        }

        return () => {
            isMounted = false;
        };
    }, [auth?.accessToken, persist, refresh]);

    return (
        <>
            {!persist ? (
                <Outlet />
            ) : isLoading ? (
                <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
                    <div className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white shadow-md text-sm font-medium text-slate-700">
                        <span className="h-2.5 w-2.5 rounded-full bg-indigo-600 animate-pulse" aria-hidden="true"></span>
                        <span>Loading...</span>
                    </div>
                </div>
            ) : (
                <Outlet />
            )}
        </>
    );
};

export default PersistLogin;