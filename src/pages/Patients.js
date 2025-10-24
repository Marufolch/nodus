// Patients.js - Gestión de pacientes

const { useState } = React;

function Patients() {
  const [patients, setPatients] = useState(loadLS(LS.patients, []));
  const [form, setForm] = useState({ name: "", dni: "", phone: "" });

  function addPatient() {
    if(!form.name || !form.dni) return;
    
    const next = [...patients, { id: uid("p"), ...form }];
    setPatients(next); 
    saveLS(LS.patients, next); 
    setForm({ name: "", dni: "", phone: ""});
  }
  
  function removePatient(id) {
    const next = patients.filter(p => p.id !== id); 
    setPatients(next); 
    saveLS(LS.patients, next);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <Users className="w-4 h-4"/> Pacientes
      </h2>
      
      <Card>
        <div className="grid md:grid-cols-3 gap-3">
          <Input 
            label="Nombre" 
            value={form.name} 
            onChange={(e)=>setForm({...form, name:e.target.value})} 
          />
          <Input 
            label="DNI" 
            value={form.dni} 
            onChange={(e)=>setForm({...form, dni:e.target.value})} 
          />
          <Input 
            label="Teléfono" 
            value={form.phone} 
            onChange={(e)=>setForm({...form, phone:e.target.value})} 
          />
        </div>
        <div className="mt-3 flex justify-end">
          <Button onClick={addPatient}>
            <Plus className="w-4 h-4 inline mr-1"/>Agregar
          </Button>
        </div>
      </Card>
      
      <Card>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th>Nombre</th>
              <th>DNI</th>
              <th>Teléfono</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {patients.map(p => (
              <tr key={p.id} className="border-t">
                <td className="py-2">{p.name}</td>
                <td>{p.dni}</td>
                <td>{p.phone}</td>
                <td className="text-right">
                  <Button variant="danger" onClick={()=>removePatient(p.id)}>
                    Eliminar
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

// Exportar para uso global
window.Patients = Patients;