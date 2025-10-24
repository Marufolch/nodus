// AdminHome.js - Panel de administración

function AdminHome() {
  const appts = loadLS(LS.appointments, []);
  const today = new Date();
  const todayCount = appts.filter(a => 
    new Date(a.datetime).toDateString() === today.toDateString()
  ).length;
  const total = appts.length;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Panel Administración</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Kpi label="Turnos de hoy" value={todayCount} />
        <Kpi label="Turnos totales" value={total} />
        <Kpi label="Pacientes" value={loadLS(LS.patients, []).length} />
        <Kpi label="Mensajes" value={loadLS(LS.messages, []).length} />
      </div>
      
      <Card>
        <p className="text-sm text-slate-600">
          Atajos: Gestionar <b>Pacientes</b> y <b>Turnos</b> desde el menú lateral.
        </p>
      </Card>
    </div>
  );
}

// Exportar para uso global
window.AdminHome = AdminHome;