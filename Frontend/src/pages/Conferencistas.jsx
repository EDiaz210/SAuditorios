import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api";

export default function Conferencistas() {
    const initialForm = {
        nombre: "",
        apellido: "",
        cedula: "",
        genero: "",
        ciudad: "",
        direccion: "",
        fecha_nacimiento: "",
        telefono: "",
        email: "",
        empresa: ""
    };

    const [form, setForm] = useState(initialForm);
    const [items, setItems] = useState([]);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Cargar conferencistas al montar el componente
    useEffect(() => {
        cargarConferencistas();
    }, []);

    const cargarConferencistas = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_URL}/conferencistas`);
            if (response.data.ok) {
                setItems(response.data.conferencistas);
            }
        } catch (err) {
            setError("Error al cargar conferencistas");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const reset = () => {
        setForm(initialForm);
        setEditId(null);
        setError("");
    };

    const guardar = async (e) => {
        e.preventDefault();
        if (!form.nombre || !form.apellido || !form.cedula || !form.email) {
            setError("Faltan campos requeridos");
            return;
        }

        try {
            setLoading(true);
            if (editId) {
                const response = await axios.put(`${API_URL}/conferencistas/${editId}`, form);
                if (response.data.ok) {
                    setItems(items.map(i => i._id === editId ? response.data.conferencista : i));
                    reset();
                }
            } else {
                const response = await axios.post(`${API_URL}/conferencistas`, form);
                if (response.data.ok) {
                    setItems([...items, response.data.conferencista]);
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
        const it = items.find(i => i._id === id);
        if (!it) return;
        setForm({ ...it });
        setEditId(id);
    };

    const eliminar = async (id) => {
        if (!window.confirm("¿Eliminar este conferencista?")) return;
        try {
            const response = await axios.delete(`${API_URL}/conferencistas/${id}`);
            if (response.data.ok) {
                setItems(items.filter(i => i._id !== id));
            }
        } catch (err) {
            setError("Error al eliminar");
            console.error(err);
        }
    };

    return (
        <section className="bg-[#fff8f0] border border-[#c1b2a0] rounded-md p-6 shadow-md font-mono text-[#3e2f1c]">
            <h3 className="text-xl font-bold mb-5 uppercase">Gestión de Conferencistas</h3>

            {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

            <form onSubmit={guardar} className="grid grid-cols-2 gap-4 mb-6">
                <input name="nombre" value={form.nombre} onChange={onChange} placeholder="Nombre" className="form-input" />
                <input name="apellido" value={form.apellido} onChange={onChange} placeholder="Apellido" className="form-input" />
                <input name="cedula" value={form.cedula} onChange={onChange} placeholder="Cédula" className="form-input" />
                <input name="genero" value={form.genero} onChange={onChange} placeholder="Género" className="form-input" />
                <input name="ciudad" value={form.ciudad} onChange={onChange} placeholder="Ciudad" className="form-input" />
                <input name="direccion" value={form.direccion} onChange={onChange} placeholder="Dirección" className="form-input" />
                <input type="date" name="fecha_nacimiento" value={form.fecha_nacimiento} onChange={onChange} className="form-input" />
                <input name="telefono" value={form.telefono} onChange={onChange} placeholder="Teléfono" className="form-input" />
                <input name="email" value={form.email} onChange={onChange} placeholder="Email" className="form-input" />
                <input name="empresa" value={form.empresa} onChange={onChange} placeholder="Empresa" className="form-input" />

                <div className="col-span-2 flex gap-3 justify-start mt-2">
                    <button type="submit" disabled={loading} className="bg-[#4b796e] hover:bg-[#3a6259] text-white px-4 py-2 rounded shadow transition disabled:opacity-50">
                        {loading ? "Guardando..." : (editId ? "Actualizar" : "Guardar")}
                    </button>
                    <button type="button" onClick={reset} className="bg-[#a58f6f] hover:bg-[#8c7554] text-white px-4 py-2 rounded shadow transition">
                        Cancelar
                    </button>
                </div>
            </form>

            <table className="min-w-full border border-[#a58f6f] text-sm bg-[#fdf6ec]">
                <thead className="bg-[#e2d3b3] text-left">
                    <tr>
                        <th className="th">Nombre</th>
                        <th className="th">Apellido</th>
                        <th className="th">Cédula</th>
                        <th className="th">Género</th>
                        <th className="th">Ciudad</th>
                        <th className="th">Dirección</th>
                        <th className="th">Fecha Nac.</th>
                        <th className="th">Teléfono</th>
                        <th className="th">Email</th>
                        <th className="th">Empresa</th>
                        <th className="th text-center">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((c) => (
                        <tr key={c._id} className="hover:bg-[#f4ecd8] transition">
                            <td className="td">{c.nombre}</td>
                            <td className="td">{c.apellido}</td>
                            <td className="td">{c.cedula}</td>
                            <td className="td">{c.genero}</td>
                            <td className="td">{c.ciudad}</td>
                            <td className="td">{c.direccion}</td>
                            <td className="td">{new Date(c.fecha_nacimiento).toLocaleDateString()}</td>
                            <td className="td">{c.telefono}</td>
                            <td className="td">{c.email}</td>
                            <td className="td">{c.empresa}</td>
                            <td className="td text-center">
                                <button onClick={() => editar(c._id)} className="text-[#3a6259] hover:underline mr-3">Editar</button>
                                <button onClick={() => eliminar(c._id)} className="text-[#a84738] hover:underline">Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Tailwind helper classes */}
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
