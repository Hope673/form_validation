import { Link } from 'react-router-dom';

const Missing = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-12">
            <section className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg text-center">
                {/* 404 Badge */}
                <div className="mx-auto flex items-center justify-center h-14 w-14 rounded-full bg-indigo-50 mb-5">
                    <span className="text-indigo-600 text-xl font-bold" aria-hidden="true">
                        404
                    </span>
                </div>

                {/* Heading & Message */}
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
                    Page Not Found
                </p>
                <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    Oops!
                </h1>
                <p className="text-sm text-slate-500 mt-2 mb-8">
                    The page you are looking for does not exist or may have been moved.
                </p>

                {/* Action */}
                <Link
                    to="/"
                    className="inline-flex items-center justify-center w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 focus:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-lg shadow-sm hover:outline-none focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-200"
                >
                    Visit Our Homepage
                </Link>
            </section>
        </div>
    );
};

export default Missing;