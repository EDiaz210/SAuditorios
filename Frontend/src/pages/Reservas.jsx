import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api";

export default function Reservas() {
    const [conferencistas, setConferencistas] = useState([]);
    const [auditorios, setAuditorios] = useState([]);
    const [items, setItems] = useState([]);
    const [form, setForm] = useState({
        codigo: "",
        descripcion: "",
        conferencista: "",
        auditorio: ""
    });
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Cargar datos al montar
    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            setLoading(true);
            const [confRes, audRes, resRes] = await Promise.all([
                axios.get(`${API_URL}/conferencistas`),
                axios.get(`${API_URL}/auditorios`),
                axios.get(`${API_URL}/reservas`)
            ]);

            if (confRes.data.ok) setConferencistas(confRes.data.conferencistas);
            if (audRes.data.ok) setAuditorios(audRes.data.auditorios);
            if (resRes.data.ok) setItems(resRes.data.reservas);
        } catch (err) {
            setError("Error al cargar datos");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const onChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const reset = () => {
        setForm({
            codigo: "",
            descripcion: "",
            conferencista: "",
            auditorio: ""
        });
        setEditId(null);
        setError("");
    };

    const guardar = async (e) => {
        e.preventDefault();
        const { codigo, descripcion, conferencista, auditorio } = form;
        if (!codigo || !conferencista || !auditorio) {
            setError("Campos requeridos faltando");
            return;
        }

        const payload = { codigo, descripcion, conferencista, auditorio };

        try {
            setLoading(true);
            if (editId) {
                const response = await axios.put(`${API_URL}/reservas/${editId}`, payload);
                if (response.data.ok) {
                    setItems(items.map(i => i._id === editId ? response.data.reserva : i));
                    reset();
                }
            } else {
                const response = await axios.post(`${API_URL}/reservas`, payload);
                if (response.data.ok) {
                    setItems([...items, response.data.reserva]);
                    reset();
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || "Error al guardar");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const editar = (id) => {
        const r = items.find(i => i._id === id);
        if (!r) return;
        setForm({
            codigo: r.codigo,
            descripcion: r.descripcion,
            conferencista: r.conferencista._id,
            auditorio: r.auditorio._id
        });
        setEditId(id);
    };

    const eliminar = async (id) => {
        if (!window.confirm("¿Eliminar esta reserva?")) return;
        try {
            const response = await axios.delete(`${API_URL}/reservas/${id}`);
            if (response.data.ok) {
                setItems(items.filter(i => i._id !== id));
            }
        } catch (err) {
            setError("Error al eliminar");
            console.error(err);
        }
    };

    const getNombreConferencista = (id) => {
        const conf = conferencistas.find(c => c._id === id);
        return conf ? `${conf.nombre} ${conf.apellido}` : "-";
    };

    const getNombreAuditorio = (id) => {
        const aud = auditorios.find(a => a._id === id);
        return aud ? aud.nombre : "-";
    };

    return (
        <section className="bg-[#fff8f0] border border-[#c1b2a0] rounded-md p-6 shadow-md font-mono text-[#3e2f1c]">
            <h3 className="text-xl font-bold mb-5 uppercase">Gestión de Reservas</h3>

            {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

            <form onSubmit={guardar} className="grid grid-cols-2 gap-4 mb-6">
                <input
                    name="codigo"
                    value={form.codigo}
                    onChange={onChange}
                    placeholder="Código de reserva"
                    className="form-input"
                />

                <input
                    name="descripcion"
                    value={form.descripcion}
                    onChange={onChange}
                    placeholder="Descripción"
                    className="form-input"
                />

                <select
                    name="conferencista"
                    value={form.conferencista}
                    onChange={onChange}
                    className="form-input"
                >
                    <option value="">Seleccione conferencista</option>
                    {conferencistas.map((c) => (
                        <option key={c._id} value={c._id}>
                            {c.nombre} {c.apellido}
                        </option>
                    ))}
                </select>

                <select
                    name="auditorio"
                    value={form.auditorio}
                    onChange={onChange}
                    className="form-input"
                >
                    <option value="">Seleccione auditorio</option>
                    {auditorios.map((a) => (
                        <option key={a._id} value={a._id}>
                            {a.nombre}
                        </option>
                    ))}
                </select>

                <div className="col-span-2 flex gap-3 items-center mt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#4b796e] hover:bg-[#3a6259] text-white px-4 py-2 rounded shadow disabled:opacity-50"
                    >
                        {loading ? "Guardando..." : (editId ? "Actualizar" : "Guardar")}
                    </button>
                    <button
                        type="button"
                        onClick={reset}
                        className="bg-[#a58f6f] hover:bg-[#8c7554] text-white px-4 py-2 rounded shadow"
                    >
                        Cancelar
                    </button>
                </div>
            </form>

            <div className="overflow-x-auto">
                <table className="min-w-full border border-[#a58f6f] text-sm bg-[#fdf6ec]">
                    <thead className="bg-[#e2d3b3] text-left">
                        <tr>
                            <th className="th">Código</th>
                            <th className="th">Descripción</th>
                            <th className="th">Conferencista</th>
                            <th className="th">Auditorio</th>
                            <th className="th text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((r) => (
                            <tr key={r._id} className="hover:bg-[#f4ecd8] transition">
                                <td className="td">{r.codigo}</td>
                                <td className="td">{r.descripcion}</td>
                                <td className="td">{getNombreConferencista(r.conferencista._id)}</td>
                                <td className="td">{getNombreAuditorio(r.auditorio._id)}</td>
                                <td className="td text-center">
                                    <button
                                        onClick={() => editar(r._id)}
                                        className="text-[#3a6259] hover:underline mr-3"
                                    >
                                        Editar
                                    </button>
                                    <button
                                        onClick={() => eliminar(r._id)}
                                        className="text-[#a94442] hover:underline"
                                    >
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            <style>{`
                .form-input {
                    border: 2px solid #d6c3a1;
                    background: #fdf6ec;
                    padding: 0.5rem;
                    border-radius: 0.375rem;
                    transition: border-color 0.2s;
                }
                .form-input:focus {
                    outline: none;
                    border-color: #6e5840;
                }
                .th {
                    border: 1px solid #c1b2a0;
                    padding: 0.5rem;
                }
                .td {
                    border: 1px solid #c1b2a0;
                    padding: 0.5rem;
                }
            `}</style>
        </section>
    );
}
