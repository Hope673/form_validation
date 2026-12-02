import { useState, useEffect } from "react";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { useNavigate, useLocation } from "react-router-dom";

const Users = () => {
    const [users, setUsers] = useState([]);
    const axiosPrivate = useAxiosPrivate();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        let isMounted = true;
        const controller = new AbortController();

        const fetchUsers = async () => {
            try {
                const response = await axiosPrivate.get('/user', {
                    signal: controller.signal
                });
                if (isMounted) {
                    setUsers(response.data);
                }
            } catch (error) {
                if (error.name === 'CanceledError' || error.code === 'ERR_CANCELED') {
                    return;
                }
                console.error('Error fetching users:', error);
                navigate('/login', { state: { from: location }, replace: true });
            }
        };

        fetchUsers();

        return () => {
            isMounted = false;
            controller.abort();
        };
    }, [axiosPrivate, navigate, location]);

    return (
        <article>
            {/* Header & Count */}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900">
                    Users List
                </h2>
                {users?.length > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
                        {users.length} {users.length === 1 ? 'user' : 'users'}
                    </span>
                )}
            </div>

            {/* List or Empty State */}
            {users?.length ? (
                <ul className="space-y-2">
                    {users.map((user, i) => (
                        <li
                            key={user?._id || user?.id || i}
                            className="flex items-center gap-3 p-3 rounded-lg bg-white hover:bg-indigo-50/70 transition duration-150"
                        >
                            <div className="flex items-center justify-center h-8 w-8 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold uppercase shrink-0">
                                {user?.username?.charAt(0) || '?'}
                            </div>
                            <span className="text-sm font-medium text-slate-800">
                                {user?.username}
                            </span>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="py-6 text-center text-sm text-slate-500">
                    No users found.
                </p>
            )}
        </article>
    );
};

export default Users;