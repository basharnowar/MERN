import React, { useState } from 'react';

const UserForm = (props) => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const createUser = (e) => {
        e.preventDefault();

        const newUser = {firstName, lastName, email, password, confirmPassword}

        setFirstName("");
        setLastName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 flex flex-col items-center justify-center gap-6 p-6">

            <form onSubmit={createUser} className="w-full max-w-md bg-white/10 backdrop-blur border border-white/20 rounded-3xl p-8 space-y-4">
               

                <div className="flex gap-3">
                    <input type="text" placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                        className="w-1/2 bg-white/5 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-400" />
                    <input type="text" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)}
                        className="w-1/2 bg-white/5 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-400" />
                </div>

                <input type="text" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-400" />

                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-400" />

                <input type="password" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/20 text-white placeholder-slate-400 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-400" />

                <input type="submit" value="Create"
                    className="w-full bg-emerald-500 text-slate-900 font-bold py-3 rounded-xl hover:bg-emerald-400 active:scale-95 transition cursor-pointer" />
            </form>

            <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-6 text-slate-200">
             
                <p>{firstName}</p>
                <p>{lastName}</p>
                <p>{email}</p>
                <p>{password}</p>
                <p>{confirmPassword}</p>
            </div>

        </div>
    );
}

export default UserForm;