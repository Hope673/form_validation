import { Link } from 'react-router-dom';

const Lounge = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
            <section className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-lg">
                {/* Header */}
                <div className="mb-8">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 mb-3">
                        Editor & Admin Access
                    </span>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                        The Lounge
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Editor and Admin can lounge here
                    </p>
                </div>

                {/* Content Area */}
                <div className="mb-8 p-5 rounded-xl bg-slate-50 text-sm text-slate-600">
                    Shared workspace for editors and administrators to coordinate updates and reviews.
                </div>

                {/* Footer Navigation */}
                <div>
                    <Link
                        to="/"
                        className="inline-flex items-center justify-center py-2.5 px-4 bg-slate-100 hover:bg-slate-200 focus:bg-slate-200 text-slate-700 font-semibold rounded-lg hover:outline-none focus:outline-none focus:ring-2 focus:ring-slate-400 transition duration-200"
                    >
                        Home
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Lounge;