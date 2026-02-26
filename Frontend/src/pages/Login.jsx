import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [clave, setClave] = useState("");
    const [error, setError] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        const res = await login(email, clave);
        if (!res.ok) setError(res.message || "Error al iniciar sesión.");
    };

    return (
        <div className="h-screen flex flex-col bg-gradient-to-b from-[#f4ecd8] to-[#d8cfc4] font-mono">
            <header className="p-6 text-[#3e2f1c] bg-[#e2d3b3] border-b-4 border-[#a58f6f] shadow-md">
                <h1 className="text-3xl font-bold tracking-wide uppercase">Sistema de Conferencias</h1>
                <p className="text-sm mt-1 italic">Gestión de conferencistas y auditorios</p>
            </header>

            <div className="flex flex-1">
                <main className="flex-1 flex items-center justify-center">
                    <form
                        onSubmit={submit}
                        className="bg-[#fff8f0] border-4 border-[#a58f6f] p-8 rounded-md shadow-[4px_4px_0px_#a58f6f] w-full max-w-md transition-all duration-300"
                    >
                        <h2 className="text-center text-xl font-bold mb-4 text-[#3e2f1c] uppercase">Iniciar Sesión</h2>

                        {error && (
                            <div className="mb-4 p-3 text-sm text-[#8b2f2f] bg-[#fce9e9] border border-[#e1bebe] rounded shadow-sm">
                                {error}
                            </div>
                        )}

                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2 text-[#4a3b2b]">Correo electrónico</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full border-2 border-[#c1b2a0] p-2 rounded bg-[#fdf6ec] focus:outline-none focus:border-[#6e5840] transition"
                                placeholder="ejemplo@correo.com"
                            />
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-semibold mb-2 text-[#4a3b2b]">Clave</label>
                            <input
                                type="password"
                                value={clave}
                                onChange={(e) => setClave(e.target.value)}
                                required
                                className="w-full border-2 border-[#c1b2a0] p-2 rounded bg-[#fdf6ec] focus:outline-none focus:border-[#6e5840] transition"
                                placeholder="••••••••"
                            />
                        </div>

                        <div className="flex justify-center gap-4">
                            <button
                                type="submit"
                                className="bg-[#6e5840] hover:bg-[#5e4c35] text-white px-5 py-2 rounded transition shadow-md"
                            >
                                Ingresar
                            </button>
                            <button
                                type="button"
                                onClick={() => { setEmail(""); setClave(""); setError(""); }}
                                className="bg-[#c05746] hover:bg-[#a84738] text-white px-5 py-2 rounded transition shadow-md"
                            >
                                Salir
                            </button>
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
}
