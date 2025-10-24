// Appointments.js - Gestión de turnos

const { useState, useMemo } = React;

function Appointments() {
  const [patients] = useState(loadLS(LS.patients, []));
  const [users] = useState(loadLS(LS.users, []));
  const medicos = users.filter(u => u.role === roles.MEDICO);
  const [list, setList] = useState(loadLS(LS.appointments, []));
  const [form, setForm] = useState({ 
    patientId: patients[0]?.id || "", 
    medicoId: medicos[0]?.id || "", 
    datetime: new Date().toISOString().slice(0,16), 
    motivo: "Consulta"
  });

  function create() {
    const p = patients.find(x => x.id === form.patientId); 
    const m = medicos.find(x => x.id === form.medicoId);
    if (!p || !m) return;
    
    const appt = { 
      id: uid("a"), 
      patientId: p.id, 
      patientName: p.name, 
      medicoId: m.id, 
      medicoName: m.name, 
      datetime: new Date(form.datetime).toISOString(), 
      motivo: form.motivo, 
      status: "ACTIVO" 
    };
    
    const next = [...list, appt]; 
    setList(next); 
    saveLS(LS.appointments, next);
  }

  function cancel(id) { 
    const next = list.map(a => a.id === id ? {...a, status:"CANCELADO"} : a); 
    setList(next); 
    saveLS(LS.appointments, next); 
  }

  const grouped = useMemo(() => {
    return [...list].sort((a,b) => new Date(a.datetime) - new Date(b.datetime));
  }, [list]);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <CalendarDays className="w-4 h-4"/> Turnos
      </h2>
      
      <Card>
        <div className="grid md:grid-cols-4 gap-3">
          <label className="text-sm">
            <div className="text-slate-600 mb-1">Paciente</div>
            <select 
              className="w-full border rounded-xl px-3 py-2" 
              value={form.patientId} 
              onChange={e => setForm({...form, patientId:e.target.value})}
            >
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </label>
          
          <label className="text-sm">
            <div className="text-slate-600 mb-1">Médico</div>
            <select 
              className="w-full border rounded-xl px-3 py-2" 
              value={form.medicoId} 
              onChange={e => setForm({...form, medicoId:e.target.value})}
            >
              {medicos.map(m => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
          </label>
          
          <Input 
            label="Fecha y hora" 
            type="datetime-local" 
            value={form.datetime} 
            onChange={e => setForm({...form, datetime:e.target.value})} 
          />
          
          <Input 
            label="Motivo" 
            value={form.motivo} 
            onChange={e => setForm({...form, motivo:e.target.value})} 
          />
        </div>
        
        <div className="mt-3 flex justify-end">
          <Button onClick={create}>
            <Plus className="w-4 h-4 inline mr-1"/>Agendar
          </Button>
        </div>
      </Card>
      
      <Card>
        <h3 className="font-medium mb-2">Agenda</h3>
        <ul className="divide-y">
          {grouped.map(a => (
            <li key={a.id} className="py-2 text-sm flex flex-wrap gap-2 items-center justify-between">
              <div>
                <span className="font-medium">{formatDateHuman(a.datetime)}</span> · {a.patientName} → {a.medicoName} · 
                <span className={`px-2 py-0.5 rounded-full text-xs ${a.status==="ACTIVO"?"bg-emerald-100 text-emerald-700":"bg-rose-100 text-rose-700"}`}>
                  {a.status}
                </span>
              </div>
              {a.status === "ACTIVO" && (
                <Button variant="danger" onClick={() => cancel(a.id)}>
                  Cancelar
                </Button>
              )}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

// Exportar para uso global
window.Appointments = Appointments;