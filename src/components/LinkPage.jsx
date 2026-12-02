import { Link } from 'react-router-dom';

const LinkPage = () => {
    const publicLinks = [
        { to: '/login', label: 'Login', description: 'Sign in to your account' },
        { to: '/register', label: 'Register', description: 'Create a new account' },
        { to: '/unauthorized', label: 'Unauthorized', description: 'View access-denied page' }
    ];

    const privateLinks = [
        { to: '/', label: 'Home', description: 'Main user dashboard' },
        { to: '/editor', label: 'Editors Page', description: 'Editor role workspace' },
        { to: '/admin', label: 'Admin Page', description: 'Administrator role workspace' },
        { to: '/lounge', label: 'Lounge', description: 'Editor and Admin lounge' }
    ];

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
            <section className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
                {/* Header */}
                <div className="mb-8">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 mb-3">
                        Directory
                    </span>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                        Links
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Navigate across public and protected routes
                    </p>
                </div>

                {/* Public Routes */}
                <div className="mb-7">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Public
                    </h2>
                    <nav className="space-y-2.5">
                        {publicLinks.map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="group flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-indigo-50 focus:bg-indigo-50 hover:outline-none focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                            >
                                <div>
                                    <p className="font-semibold text-slate-800 group-hover:text-indigo-700 transition duration-150">
                                        {item.label}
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
                </div>

                {/* Private Routes */}
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                        Private
                    </h2>
                    <nav className="space-y-2.5">
                        {privateLinks.map((item) => (
                            <Link
                                key={item.to}
                                to={item.to}
                                className="group flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-indigo-50 focus:bg-indigo-50 hover:outline-none focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                            >
                                <div>
                                    <p className="font-semibold text-slate-800 group-hover:text-indigo-700 transition duration-150">
                                        {item.label}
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
                </div>
            </section>
        </div>
    );
};

export default LinkPage;