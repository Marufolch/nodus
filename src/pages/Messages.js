// Messages.js - Sistema de mensajería

const { useState } = React;

function Messages({ user }) {
  const [messages, setMessages] = useState(loadLS(LS.messages, []));
  const [users] = useState(loadLS(LS.users, []));
  const [to, setTo] = useState(users.find(u => u.id !== user.id)?.id || "");
  const [text, setText] = useState("");

  function send() {
    if(!text) return;
    
    const msg = { 
      id: uid("m"), 
      from: user.id, 
      to, 
      text, 
      at: formatDateISO(new Date()) 
    };
    
    const next = [msg, ...messages]; 
    setMessages(next); 
    saveLS(LS.messages, next); 
    setText("");
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold flex items-center gap-2">
        <Mail className="w-4 h-4"/> Mensajes
      </h2>
      
      <Card>
        <div className="grid md:grid-cols-4 gap-3">
          <label className="text-sm">
            <div className="text-slate-600 mb-1">Para</div>
            <select 
              value={to} 
              onChange={e => setTo(e.target.value)} 
              className="w-full border rounded-xl px-3 py-2"
            >
              {users.filter(u => u.id !== user.id).map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </label>
          
          <div className="md:col-span-3">
            <Input 
              label="Mensaje" 
              value={text} 
              onChange={e => setText(e.target.value)} 
              placeholder="Recordatorio, cambio de turno..." 
            />
          </div>
        </div>
        
        <div className="mt-3 flex justify-end">
          <Button onClick={send}>Enviar</Button>
        </div>
      </Card>
      
      <Card>
        <h3 className="font-medium mb-2">Bandeja</h3>
        <ul className="divide-y text-sm">
          {messages.length === 0 && (
            <li className="py-2 text-slate-500">Sin mensajes</li>
          )}
          {messages.map(m => {
            const from = users.find(u => u.id === m.from)?.name || "?";
            const toName = users.find(u => u.id === m.to)?.name || "?";
            return (
              <li key={m.id} className="py-2 flex justify-between">
                <span><b>{from}</b> → {toName}: {m.text}</span>
                <span className="text-slate-500">{formatDateHuman(m.at)}</span>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );
}

// Exportar para uso global
window.Messages = Messages;