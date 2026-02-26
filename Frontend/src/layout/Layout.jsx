import { Link, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
    const { user, logout } = useAuth();
    const location = useLocation();

    const NavItem = ({ to, label }) => (
        <Link
            to={to}
            className={`flex items-center gap-3 px-4 py-2 rounded mb-2 transition-all font-semibold
                ${
                    location.pathname === to
                        ? "bg-[#a58f6f] text-white shadow-inner"
                        : "hover:bg-[#d6c3a1] text-[#3e2f1c]"
                }
            `}
        >
            <div className="w-5 h-5 bg-[#e2d3b3] border border-[#a58f6f] rounded-sm shadow" />
            <span>{label}</span>
        </Link>
    );

    return (
        <div className="flex h-screen font-mono bg-[#f4ecd8] text-[#3e2f1c]">
            <aside className="w-64 bg-[#e2d3b3] border-r-4 border-[#a58f6f] text-[#3e2f1c] flex flex-col p-5 shadow-lg">
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-[#fdf6ec] border border-[#a58f6f] rounded shadow-inner" />
                    <div>
                        <h1 className="font-bold text-lg uppercase">Gestión Conferencias</h1>
                        <p className="text-xs italic">Reservas de auditorios</p>
                    </div>
                </div>

                <nav className="flex-1">
                    <NavItem to="/" label="Usuario" />
                    <NavItem to="/conferencistas" label="Conferencistas" />
                    <NavItem to="/auditorios" label="Auditorios" />
                    <NavItem to="/reservas" label="Reservas" />
                </nav>

                <button
                    onClick={logout}
                    className="mt-4 bg-[#c05746] hover:bg-[#a84738] text-white px-4 py-2 rounded shadow transition"
                >
                    Cerrar sesión
                </button>
            </aside>

            {/* Main content area */}
            <main className="flex-1 p-6 overflow-auto bg-[#fff8f0]">
                <div className="mb-6 bg-[#fdf6ec] border border-[#c1b2a0] p-5 rounded-md shadow-md">
                    <h2 className="text-xl font-bold mb-1">Bienvenido - {user?.name}</h2>
                    <p className="text-sm text-[#6e5840]">{user?.email}</p>
                </div>

                <Outlet />
            </main>
        </div>
    );
}
