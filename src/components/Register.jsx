import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from '../api/axios';

const USER_REGEX = /^[a-zA-Z][a-zA-Z0-9-_]{3,23}$/;
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;
const REGISTER_URL = '/register';

const Register = () => {
    const userRef = useRef();
    const errRef = useRef();

    const [user, setUser] = useState('');
    const [validName, setValidName] = useState(false);
    const [userFocus, setUserFocus] = useState(false);

    const [pwd, setPwd] = useState('');
    const [validPwd, setValidPwd] = useState(false);
    const [pwdFocus, setPwdFocus] = useState(false);

    const [matchPwd, setMatchPwd] = useState('');
    const [validMatch, setValidMatch] = useState(false);
    const [matchFocus, setMatchFocus] = useState(false);

    const [errMsg, setErrMsg] = useState('');
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        userRef.current.focus();
    }, []);

    useEffect(() => {
        const result = USER_REGEX.test(user);
        setValidName(result);
    }, [user]);

    useEffect(() => {
        const result = PWD_REGEX.test(pwd);
        setValidPwd(result);
        const match = pwd === matchPwd;
        setValidMatch(match);
    }, [pwd, matchPwd]);

    useEffect(() => {
        setErrMsg('');
    }, [user, pwd, matchPwd]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const v1 = USER_REGEX.test(user);
        const v2 = PWD_REGEX.test(pwd);
        if (!v1 || !v2) {
            setErrMsg('Invalid Entry');
            return;
        }
        try {
            const response = await axios.post(
                REGISTER_URL,
                JSON.stringify({ username: user, password: pwd }),
                {
                    headers: { 'Content-Type': 'application/json' },
                    withCredentials: true
                }
            );
            console.log('registration successful');
            setSuccess(true);
            setUser('');
            setPwd('');
            setMatchPwd('');
        } catch (err) {
            if (!err?.response) {
                setErrMsg('No Server Response');
            } else if (err.response?.status === 409) {
                setErrMsg('Username Taken');
            } else {
                setErrMsg(err.response?.data?.message || `Registration Failed (${err.response.status})`);
            }
            console.error(err);
            errRef.current.focus();
        }
    };

    return (
        <div className="flex items-center justify-center bg-blue-500 px-4 py-12">
            {success ? (
                <section className="w-full max-w-md bg-blue-500 p-8 rounded-2xl shadow-lg border border-slate-100 text-center">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 mb-4">
                        <span className="text-emerald-600 text-xl font-bold">✓</span>
                    </div>
                    <h1 className="text-2xl font-extrabold text-slate-900">
                        Account created!
                    </h1>
                    <p className="text-sm text-white mt-2 mb-6">
                        Your registration was successful. You can now sign in to your account.
                    </p>
                    <Link
                        to="/login"
                        className="inline-block w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-sm"
                    >
                        Sign in
                    </Link>
                </section>
            ) : (
                <section className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                    {/* Error Alert Banner */}
                    <p
                        ref={errRef}
                        className={
                            errMsg
                                ? "mb-6 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm font-medium text-center"
                                : "sr-only"
                        }
                        aria-live="assertive"
                    >
                        {errMsg}
                    </p>

                    {/* Header */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-extrabold text-slate-900">
                            Create an account
                        </h1>
                        <p className="text-sm text-slate-500 mt-2">
                            Sign up to get started
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Username Field */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label
                                    htmlFor="username"
                                    className="block text-sm font-medium text-slate-700"
                                >
                                    Username
                                </label>
                                {validName && (
                                    <span className="text-xs font-semibold text-emerald-600">
                                        ✓ Valid
                                    </span>
                                )}
                                {!validName && user && (
                                    <span className="text-xs font-semibold text-red-500">
                                        ✕ Invalid
                                    </span>
                                )}
                            </div>
                            <input
                                type="text"
                                id="username"
                                ref={userRef}
                                autoComplete="off"
                                required
                                aria-invalid={validName ? "false" : "true"}
                                aria-describedby="uidnote"
                                onFocus={() => setUserFocus(true)}
                                onBlur={() => setUserFocus(false)}
                                onChange={(e) => setUser(e.target.value)}
                                value={user}
                                placeholder="Choose a username"
                                className={`w-full px-4 py-2.5 bg-slate-50 border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 transition duration-200 ${
                                    user && !validName
                                        ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                                        : validName
                                        ? "border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500"
                                        : "border-slate-300 focus:ring-indigo-500 focus:border-indigo-500"
                                }`}
                            />
                            <p
                                id="uidnote"
                                className={
                                    userFocus && user && !validName
                                        ? "mt-2 p-3 rounded-lg bg-slate-800 text-slate-100 text-xs leading-relaxed shadow-sm"
                                        : "sr-only"
                                }
                            >
                                <span className="font-semibold text-amber-400 block mb-1">
                                    Username requirements:
                                </span>
                                • 4 to 24 characters.<br />
                                • Must begin with a letter.<br />
                                • Letters, numbers, underscores, hyphens allowed.
                            </p>
                        </div>

                        {/* Password Field */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-slate-700"
                                >
                                    Password
                                </label>
                                {validPwd && (
                                    <span className="text-xs font-semibold text-emerald-600">
                                        ✓ Strong
                                    </span>
                                )}
                                {!validPwd && pwd && (
                                    <span className="text-xs font-semibold text-red-500">
                                        ✕ Weak
                                    </span>
                                )}
                            </div>
                            <input
                                type="password"
                                id="password"
                                required
                                aria-invalid={validPwd ? "false" : "true"}
                                aria-describedby="pwdnote"
                                onFocus={() => setPwdFocus(true)}
                                onBlur={() => setPwdFocus(false)}
                                onChange={(e) => setPwd(e.target.value)}
                                value={pwd}
                                placeholder="••••••••"
                                className={`w-full px-4 py-2.5 bg-slate-50 border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 transition duration-200 ${
                                    pwd && !validPwd
                                        ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                                        : validPwd
                                        ? "border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500"
                                        : "border-slate-300 focus:ring-indigo-500 focus:border-indigo-500"
                                }`}
                            />
                            <p
                                id="pwdnote"
                                className={
                                    pwdFocus && !validPwd
                                        ? "mt-2 p-3 rounded-lg bg-slate-800 text-slate-100 text-xs leading-relaxed shadow-sm"
                                        : "sr-only"
                                }
                            >
                                <span className="font-semibold text-amber-400 block mb-1">
                                    Password requirements:
                                </span>
                                • 8 to 24 characters.<br />
                                • Must include uppercase & lowercase letters, a number, and a special character.<br />
                                • Allowed special characters:{" "}
                                <span className="font-mono bg-slate-700 px-1.5 py-0.5 rounded text-amber-300">
                                    <span aria-label="exclamation mark">!</span>{" "}
                                    <span aria-label="at symbol">@</span>{" "}
                                    <span aria-label="hashtag">#</span>{" "}
                                    <span aria-label="dollar sign">$</span>{" "}
                                    <span aria-label="percent">%</span>
                                </span>
                            </p>
                        </div>

                        {/* Confirm Password Field */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label
                                    htmlFor="confirm"
                                    className="block text-sm font-medium text-slate-700"
                                >
                                    Confirm Password
                                </label>
                                {validMatch && matchPwd && (
                                    <span className="text-xs font-semibold text-emerald-600">
                                        ✓ Matches
                                    </span>
                                )}
                                {!validMatch && matchPwd && (
                                    <span className="text-xs font-semibold text-red-500">
                                        ✕ Mismatch
                                    </span>
                                )}
                            </div>
                            <input
                                type="password"
                                id="confirm"
                                required
                                aria-invalid={validMatch ? "false" : "true"}
                                aria-describedby="matchnote"
                                onFocus={() => setMatchFocus(true)}
                                onBlur={() => setMatchFocus(false)}
                                onChange={(e) => setMatchPwd(e.target.value)}
                                value={matchPwd}
                                placeholder="••••••••"
                                className={`w-full px-4 py-2.5 bg-slate-50 border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 transition duration-200 ${
                                    matchPwd && !validMatch
                                        ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                                        : validMatch && matchPwd
                                        ? "border-emerald-300 focus:ring-emerald-500 focus:border-emerald-500"
                                        : "border-slate-300 focus:ring-indigo-500 focus:border-indigo-500"
                                }`}
                            />
                            <p
                                id="matchnote"
                                className={
                                    matchFocus && !validMatch
                                        ? "mt-2 p-3 rounded-lg bg-slate-800 text-slate-100 text-xs leading-relaxed shadow-sm"
                                        : "sr-only"
                                }
                            >
                                <span className="font-semibold text-amber-400">Note:</span> Must match the first password input field.
                            </p>
                        </div>

                        {/* Submit Button */}
                        <button
                            disabled={!validName || !validPwd || !validMatch}
                            className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed text-white font-semibold rounded-lg shadow-sm focus:outline-none  transition duration-200 cursor-pointer"
                        >
                            Sign Up
                        </button>
                    </form>

                    {/* Footer Link */}
                    <p className="mt-8 text-center text-sm text-slate-600">
                        Already registered?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-indigo-600 hover:text-indigo-500 hover:underline transition duration-150"
                        >
                            Sign in
                        </Link>
                    </p>
                </section>
            )}
        </div>
    );
};

export default Register;