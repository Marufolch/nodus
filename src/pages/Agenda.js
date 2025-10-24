// Agenda.js - Agenda del médico e Historia Clínica

const { useState, useMemo } = React;

function Agenda({ medico }) {
  const [list] = useState(loadLS(LS.appointments, []));
  const [sel, setSel] = useState(new Date().toISOString().slice(0,10));
  
  const appts = useMemo(() => 
    list.filter(a => 
      a.medicoId === medico.id && 
      a.status !== "CANCELADO" && 
      new Date(a.datetime).toISOString().slice(0,10) === sel
    ).sort((a,b) => new Date(a.datetime) - new Date(b.datetime)), 
    [list, sel, medico.id]
  );

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <CalendarDays className="w-4 h-4"/> Agenda de {medico.name}
      </h2>
      
      <Card>
        <div className="flex items-end gap-3">
          <Input 
            label="Día" 
            type="date" 
            value={sel} 
            onChange={e => setSel(e.target.value)} 
          />
        </div>
      </Card>
      
      <Card>
        <ul className="divide-y">
          {appts.length === 0 && (
            <li className="py-2 text-sm text-slate-500">
              Sin turnos para la fecha seleccionada
            </li>
          )}
          {appts.map(a => <AgendaItem key={a.id} appt={a} />)}
        </ul>
      </Card>
    </div>
  );
}

// Item individual de la agenda con toggle para historia clínica
function AgendaItem({ appt }) {
  const [open, setOpen] = useState(false);

  return (
    <li className="py-3">
      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="font-medium">
            {new Date(appt.datetime).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'})}
          </span> · {appt.patientName} · {appt.motivo}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => setOpen(v => !v)}>
            Historia clínica
          </Button>
        </div>
      </div>
      {open && <History patientId={appt.patientId} patientName={appt.patientName} />}
    </li>
  );
}

// Componente Historia Clínica
function History({ patientId, patientName }) {
  const [histories, setHistories] = useState(loadLS(LS.histories, {}));
  const list = histories[patientId] || [];
  const [note, setNote] = useState("");
  const [dx, setDx] = useState("");

  function addEntry() {
    const entry = { id: uid("hc"), at: formatDateISO(new Date()), dx, note };
    const next = { ...histories, [patientId]: [entry, ...list] };
    setHistories(next); 
    saveLS(LS.histories, next); 
    setNote(""); 
    setDx("");
  }

  return (
    <Card className="mt-3">
      <h4 className="font-medium mb-2">Historia clínica – {patientName}</h4>
      
      <div className="grid md:grid-cols-2 gap-3">
        <Input 
          label="Diagnóstico" 
          value={dx} 
          onChange={e => setDx(e.target.value)} 
          placeholder="CIE-10 / texto" 
        />
        <Input 
          label="Notas" 
          value={note} 
          onChange={e => setNote(e.target.value)} 
          placeholder="Tratamiento, observaciones..." 
        />
      </div>
      
      <div className="mt-3 flex justify-end">
        <Button onClick={addEntry}>Registrar</Button>
      </div>
      
      <div className="mt-4">
        <h5 className="text-sm text-slate-500">Últimas entradas</h5>
        <ul className="divide-y text-sm">
          {list.length === 0 && (
            <li className="py-2 text-slate-500">Sin registros</li>
          )}
          {list.map(e => (
            <li key={e.id} className="py-2">
              <span className="text-slate-500">{formatDateHuman(e.at)}:</span> <b>{e.dx}</b> — {e.note}
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}

// Exportar para uso global
window.Agenda = Agenda;
window.AgendaItem = AgendaItem;
window.History = History;