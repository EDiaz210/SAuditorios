import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api";

export default function Auditorios() {
    const [form, setForm] = useState({
        cedula: "",
        nombre: "",
        ubicacion: "",
        capacidad: "",
        descripcion: ""
    });

    const [items, setItems] = useState([]);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Cargar auditorios al montar el componente
    useEffect(() => {
        cargarAuditorios();
    }, []);

    const cargarAuditorios = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_URL}/auditorios`);
            if (response.data.ok) {
                setItems(response.data.auditorios);
            }
        } catch (err) {
            setError("Error al cargar auditorios");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const reset = () => {
        setForm({ cedula: "", nombre: "", ubicacion: "", capacidad: "", descripcion: "" });
        setEditId(null);
        setError("");
    };

    const guardar = async (e) => {
        e.preventDefault();
        if (!form.nombre || !form.cedula) {
            setError("Nombre y cédula son requeridos");
            return;
        }

        const payload = {
            ...form,
            capacidad: Number(form.capacidad || 0)
        };

        try {
            setLoading(true);
            if (editId) {
                const response = await axios.put(`${API_URL}/auditorios/${editId}`, payload);
                if (response.data.ok) {
                    setItems(items.map(i => i._id === editId ? response.data.auditorio : i));
                    reset();
                }
            } else {
                const response = await axios.post(`${API_URL}/auditorios`, payload);
                if (response.data.ok) {
                    setItems([...items, response.data.auditorio]);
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
        if (!window.confirm("¿Eliminar este auditorio?")) return;
        try {
            const response = await axios.delete(`${API_URL}/auditorios/${id}`);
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
            <h3 className="text-xl font-bold mb-5 uppercase">Gestión de Auditorios</h3>

            {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">{error}</div>}

            <form onSubmit={guardar} className="grid grid-cols-2 gap-4 mb-6">
                <input
                    name="cedula"
                    value={form.cedula}
                    onChange={onChange}
                    placeholder="Cédula"
                    className="form-input"
                />
                <input
                    name="nombre"
                    value={form.nombre}
                    onChange={onChange}
                    placeholder="Nombre del auditorio"
                    className="form-input"
                />
                <input
                    name="ubicacion"
                    value={form.ubicacion}
                    onChange={onChange}
                    placeholder="Ubicación"
                    className="form-input"
                />
                <input
                    name="capacidad"
                    value={form.capacidad}
                    onChange={onChange}
                    placeholder="Capacidad"
                    className="form-input"
                />
                <textarea
                    name="descripcion"
                    value={form.descripcion}
                    onChange={onChange}
                    placeholder="Descripción"
                    className="form-input col-span-2"
                />

                <div className="col-span-2 flex gap-3 justify-start mt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-[#4b796e] hover:bg-[#3a6259] text-white px-4 py-2 rounded shadow transition disabled:opacity-50"
                    >
                        {loading ? "Guardando..." : (editId ? "Actualizar" : "Guardar")}
                    </button>
                    <button
                        type="button"
                        onClick={reset}
                        className="bg-[#a58f6f] hover:bg-[#8c7554] text-white px-4 py-2 rounded shadow transition"
                    >
                        Cancelar
                    </button>
                </div>
            </form>

            <table className="min-w-full border border-[#a58f6f] text-sm bg-[#fdf6ec]">
                <thead className="bg-[#e2d3b3] text-left">
                    <tr>
                        <th className="th">Cédula</th>
                        <th className="th">Nombre</th>
                        <th className="th">Ubicación</th>
                        <th className="th">Capacidad</th>
                        <th className="th">Descripción</th>
                        <th className="th text-center">Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((a) => (
                        <tr key={a._id} className="hover:bg-[#f4ecd8] transition">
                            <td className="td">{a.cedula}</td>
                            <td className="td">{a.nombre}</td>
                            <td className="td">{a.ubicacion}</td>
                            <td className="td">{a.capacidad}</td>
                            <td className="td">{a.descripcion}</td>
                            <td className="td text-center">
                                <button
                                    onClick={() => editar(a._id)}
                                    className="text-[#3a6259] hover:underline mr-3"
                                >
                                    Editar
                                </button>
                                <button
                                    onClick={() => eliminar(a._id)}
                                    className="text-[#a84738] hover:underline"
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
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
