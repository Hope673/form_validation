import { useNavigate, Link } from 'react-router-dom';

const Unauthorized = () => {
    const navigate = useNavigate();

    const goBack = () => navigate(-1);

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
            <section className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-100 text-center">
                {/* Warning Icon Badge */}
                <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-amber-50 border border-amber-200 mb-5">
                    <span className="text-amber-600 text-2xl font-bold" aria-hidden="true">
                        !
                    </span>
                </div>

                {/* Status Code & Heading */}
                <p className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-1">
                    403 Forbidden
                </p>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    Unauthorized
                </h1>
                <p className="text-sm text-slate-500 mt-2 mb-8">
                    You do not have permission to view the requested page. Contact an administrator if you believe this is a mistake.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                    <button
                        onClick={goBack}
                        className="flex-1 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-200 cursor-pointer"
                    >
                        Go Back
                    </button>
                    <Link
                        to="/"
                        className="flex-1 py-2.5 px-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-lg border border-slate-200 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition duration-200"
                    >
                        Home
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Unauthorized;