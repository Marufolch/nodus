// App.js - Aplicación principal

const { useState, useEffect } = React;

function App() {
  // Inicializar storage al montar
  useEffect(() => { 
    initStorage(); 
  }, []);

  const [user, setUser] = useState(null);
  const [route, setRoute] = useState("dashboard");

  function logout() { 
    setUser(null); 
    setRoute("dashboard"); 
  }

  // Si no hay usuario, mostrar pantalla de login
  if (!user) return <AuthScreen onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <TopBar user={user} onLogout={logout} />
      
      <div className="max-w-6xl mx-auto p-4 grid md:grid-cols-4 gap-4">
        <SideNav role={user.role} route={route} setRoute={setRoute} />
        
        <main className="md:col-span-3">
          {/* Rutas para ADMIN */}
          {user.role === roles.ADMIN && route === "dashboard" && <AdminHome />}
          {user.role === roles.ADMIN && route === "patients" && <Patients />}
          {user.role === roles.ADMIN && route === "appointments" && <Appointments />}

          {/* Rutas para MEDICO */}
          {user.role === roles.MEDICO && route === "dashboard" && <DoctorHome medico={user} />}
          {user.role === roles.MEDICO && route === "agenda" && <Agenda medico={user} />}

          {/* Rutas compartidas */}
          {route === "messages" && <Messages user={user} />}
          {route === "reports" && <Reports />}
        </main>
      </div>
    </div>
  );
}

// Renderizar la aplicación
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);