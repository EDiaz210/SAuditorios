export default function Dashboard() {
    return (
        <section className="bg-white border rounded p-4 shadow-sm">
        <h3 className="text-lg font-semibold mb-2">Panel Principal</h3>
        <ul className="list-disc ml-6 text-sm text-gray-700">
            <li>Conferencistas – CRUD (nombre, bio, email, teléfono).</li>
            <li>Auditorios – CRUD (nombre, capacidad, ubicación, equipo).</li>
            <li>Reservas – Asignación Conferencista ↔ Auditorio con fecha/hora.</li>
        </ul>
        </section>
    );
}
