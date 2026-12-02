import { useNavigate, Link } from 'react-router-dom';
import useLogout from '../hooks/useLogout';

const Home = () => {
    const logout = useLogout();
    const navigate = useNavigate();

    const signOut = async () => {
        await logout();
        navigate('/login');
    };

    const navLinks = [
        {
            to: '/editor',
            title: 'Editor',
            description: 'Create and manage content'
        },
        {
            to: '/admin',
            title: 'Admin',
            description: 'System settings and user roles'
        },
        {
            to: '/lounge',
            title: 'Lounge',
            description: 'Relax and connect with members'
        }
    ];

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
            <section className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                {/* Header & Status Badge */}
                <div className="text-center mb-8">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
                        <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                        You are logged in
                    </span>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                        Home
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Choose a destination below
                    </p>
                </div>

                {/* Navigation Links */}
                <nav className="space-y-3 mb-8">
                    {navLinks.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className="group flex items-center justify-between p-4 rounded-xl bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 transition duration-200"
                        >
                            <div>
                                <p className="font-semibold text-slate-800 group-hover:text-indigo-700 transition duration-150">
                                    {item.title}
                                </p>
                                <p className="text-xs text-slate-500 group-hover:text-indigo-600/80">
                                    {item.description}
                                </p>
                            </div>
                            <span className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all duration-200 font-medium">
                                →
                            </span>
                        </Link>
                    ))}
                </nav>

                {/* Sign Out Button */}
                <div className="pt-4 border-t border-slate-100">
                    <button
                        onClick={signOut}
                        className="w-full py-2.5 px-4 bg-white hover:bg-red-50 text-red-600 font-semibold rounded-lg border border-slate-200 hover:border-red-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-200 cursor-pointer"
                    >
                        Sign Out
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Home;