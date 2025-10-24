// auth.js - Pantalla de autenticación

const { useState } = React;

function AuthScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    const users = loadLS(LS.users, []);
    const found = users.find(u => u.email === email && u.password === password);
    
    if (!found) {
      return setErr("Credenciales inválidas (probar admin@nodus / medico@nodus con clave demo)");
    }
    
    onLogin(found);
  }

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-b from-indigo-50 to-white">
      <Card className="w-full max-w-md">
        <h1 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Stethoscope className="w-5 h-5"/>Ingresar
        </h1>
        <form onSubmit={handleLogin} className="space-y-3">
          <Input 
            label="Email" 
            value={email} 
            onChange={(e)=>setEmail(e.target.value)} 
            placeholder="admin@nodus" 
          />
          <Input 
            label="Contraseña" 
            type="password" 
            value={password} 
            onChange={(e)=>setPassword(e.target.value)} 
            placeholder="demo" 
          />
          {err && <div className="text-rose-600 text-sm">{err}</div>}
          <div className="flex justify-end">
            <Button type="submit">Entrar</Button>
          </div>
        </form>
        <div className="text-xs text-slate-500 mt-3">
          Usuarios de prueba: admin@nodus / medico@nodus – Clave: <b>demo</b>
        </div>
      </Card>
    </div>
  );
}

// Exportar para uso global
window.AuthScreen = AuthScreen;