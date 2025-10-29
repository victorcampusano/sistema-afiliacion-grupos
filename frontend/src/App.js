import React, { useState, useEffect } from 'react';
import { Users, Settings, Download, LogOut, Lock, Check, RefreshCw } from 'lucide-react';

// Configuración de la API
const API_BASE_URL = 'http://localhost/sistema-afiliacion/api';

const GroupAffiliationApp = () => {
  const [view, setView] = useState('login');
  const [matricula, setMatricula] = useState('');
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showMessage, setShowMessage] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [groups, setGroups] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  // Cargar grupos desde la API
  const loadGroups = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/grupos/read.php`);
      const data = await response.json();
      if (data.success) {
        setGroups(data.data);
      } else {
        setError('Error al cargar grupos');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
      console.error(err);
    }
    setLoading(false);
  };

  // Cargar inscripciones
  const loadEnrollments = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/inscripciones/read.php`);
      const data = await response.json();
      if (data.success) {
        setEnrollments(data.data);
      }
    } catch (err) {
      console.error('Error al cargar inscripciones:', err);
    }
  };

  useEffect(() => {
    if (view === 'user' || view === 'admin') {
      loadGroups();
    }
    if (view === 'admin') {
      loadEnrollments();
    }
  }, [view]);

  // Validación de matrícula
  const validateMatricula = (value) => {
    const regex = /^[a-zA-Z0-9]+$/;
    return regex.test(value) && value.length > 0;
  };

  // Login de usuario
  const handleUserLogin = () => {
    if (!validateMatricula(matricula)) {
      setError('La matrícula debe ser alfanumérica sin espacios');
      return;
    }
    setError('');
    setView('user');
  };

  // Login de administrador
  const handleAdminLogin = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setError('');
        setView('admin');
      } else {
        setError('Contraseña incorrecta');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
      console.error(err);
    }
    setLoading(false);
  };

  // Inscribir usuario en grupo
  const handleGroupSelection = async (group) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_BASE_URL}/inscripciones/create.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          matricula: matricula,
          grupo_id: group.id
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setSelectedGroup(data.grupo);
        setShowMessage(true);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Error al inscribir. Intenta nuevamente.');
      console.error(err);
    }
    setLoading(false);
  };

  // Actualizar grupo
  const handleUpdateGroup = async (groupId, field, value) => {
    const group = groups.find(g => g.id === groupId);
    const updatedGroup = { ...group, [field]: value };
    
    try {
      const response = await fetch(`${API_BASE_URL}/grupos/update.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedGroup)
      });
      
      const data = await response.json();
      
      if (data.success) {
        setGroups(groups.map(g => g.id === groupId ? updatedGroup : g));
      } else {
        setError('Error al actualizar grupo');
      }
    } catch (err) {
      setError('Error de conexión');
      console.error(err);
    }
  };

  // Agregar nuevo grupo
  const handleAddGroup = async () => {
    const newGroup = {
      label: `Nuevo Grupo ${groups.length + 1}`,
      limite: 40,
      link: 'https://example.com',
      message: 'Te has inscrito exitosamente'
    };
    
    try {
      const response = await fetch(`${API_BASE_URL}/grupos/create.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGroup)
      });
      
      const data = await response.json();
      
      if (data.success) {
        loadGroups();
      } else {
        setError('Error al crear grupo');
      }
    } catch (err) {
      setError('Error de conexión');
      console.error(err);
    }
  };

  // Exportar a CSV
  const exportToCSV = () => {
    window.open(`${API_BASE_URL}/reportes/export_csv.php`, '_blank');
  };

  // Exportar a Excel
  const exportToExcel = () => {
    window.open(`${API_BASE_URL}/reportes/export_excel.php`, '_blank');
  };

  // Vista de Login Principal
  if (view === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-8">
            <Users className="w-16 h-16 mx-auto text-blue-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-800">Sistema de Afiliación</h1>
            <p className="text-gray-600 mt-2">Inscríbete en tu grupo preferido</p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => setView('userLogin')}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Inscribirme a un Grupo
            </button>
            
            <button
              onClick={() => setView('adminLogin')}
              className="w-full bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition flex items-center justify-center gap-2"
            >
              <Lock className="w-5 h-5" />
              Acceso Administrador
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Vista de Login de Usuario
  if (view === 'userLogin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Ingresa tu Matrícula</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Número de Matrícula
              </label>
              <input
                type="text"
                value={matricula}
                onChange={(e) => setMatricula(e.target.value.trim())}
                placeholder="Ej: ABC123"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleUserLogin()}
              />
              <p className="text-sm text-gray-500 mt-1">Alfanumérico sin espacios</p>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <button
              onClick={handleUserLogin}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? 'Verificando...' : 'Continuar'}
            </button>

            <button
              onClick={() => {
                setView('login');
                setError('');
              }}
              className="w-full bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition"
            >
              Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Vista de Login de Administrador
  if (view === 'adminLogin') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <Lock className="w-16 h-16 mx-auto text-gray-700 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800">Acceso Administrador</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Contraseña
              </label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Ingresa la contraseña"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleAdminLogin()}
              />
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <button
              onClick={handleAdminLogin}
              disabled={loading}
              className="w-full bg-gray-700 text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition disabled:opacity-50"
            >
              {loading ? 'Verificando...' : 'Ingresar'}
            </button>

            <button
              onClick={() => {
                setView('login');
                setError('');
              }}
              className="w-full bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition"
            >
              Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Vista de Selección de Grupo
  if (view === 'user' && !showMessage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-4">
        <div className="max-w-4xl mx-auto pt-8">
          <div className="bg-white rounded-lg shadow-2xl p-8">
            <div className="mb-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Selecciona tu Grupo</h2>
                <p className="text-gray-600 mt-2">Matrícula: <span className="font-semibold">{matricula}</span></p>
              </div>
              <button
                onClick={loadGroups}
                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                <RefreshCw className="w-4 h-4" />
                Actualizar
              </button>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}

            {loading ? (
              <div className="text-center py-8">
                <RefreshCw className="w-12 h-12 mx-auto animate-spin text-blue-600" />
                <p className="mt-4 text-gray-600">Cargando grupos...</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {groups.map(group => (
                  <button
                    key={group.id}
                    onClick={() => handleGroupSelection(group)}
                    disabled={group.disponibles <= 0}
                    className={`p-6 rounded-lg border-2 transition transform hover:scale-105 ${
                      group.disponibles <= 0
                        ? 'bg-gray-200 border-gray-400 cursor-not-allowed'
                        : 'bg-blue-50 border-blue-400 hover:bg-blue-100'
                    }`}
                  >
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{group.label}</h3>
                    <p className="text-gray-600">
                      Disponibles: {group.disponibles} / {group.limite}
                    </p>
                    {group.disponibles <= 0 && (
                      <p className="text-red-600 font-semibold mt-2">¡Grupo Lleno!</p>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Vista de Confirmación
  if (view === 'user' && showMessage && selectedGroup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full text-center">
          <Check className="w-20 h-20 mx-auto text-green-600 mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">¡Inscripción Exitosa!</h2>
          
          <div className="bg-green-50 border border-green-300 rounded-lg p-4 mb-6">
            <p className="text-gray-700">{selectedGroup.message}</p>
          </div>

          <div className="mb-6">
            <p className="text-gray-600 mb-2">Accede a tu grupo aquí:</p>
            <a
              href={selectedGroup.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-semibold underline break-all"
            >
              {selectedGroup.link}
            </a>
          </div>

          <button
            onClick={() => {
              setView('login');
              setMatricula('');
              setSelectedGroup(null);
              setShowMessage(false);
              setError('');
            }}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Finalizar
          </button>
        </div>
      </div>
    );
  }

  // Vista de Administrador
  if (view === 'admin') {
    return (
      <div className="min-h-screen bg-gray-100 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-800">Panel de Administración</h1>
              <div className="flex gap-2">
                <button
                  onClick={loadEnrollments}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  <RefreshCw className="w-5 h-5" />
                  Actualizar
                </button>
                <button
                  onClick={() => setView('config')}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                >
                  <Settings className="w-5 h-5" />
                  Configuración
                </button>
                <button
                  onClick={() => {
                    setView('login');
                    setAdminPassword('');
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition flex items-center gap-2"
                >
                  <LogOut className="w-5 h-5" />
                  Salir
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">Inscripciones por Grupo</h2>
              <div className="flex gap-2">
                <button
                  onClick={exportToCSV}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  CSV
                </button>
                <button
                  onClick={exportToExcel}
                  className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Excel
                </button>
              </div>
            </div>

            {groups.map(group => {
              const groupEnrollments = enrollments.filter(e => e.grupo_id === group.id);
              
              return (
                <div key={group.id} className="mb-6 border border-gray-300 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{group.label}</h3>
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                      {group.inscritos} / {group.limite}
                    </span>
                  </div>

                  {groupEnrollments.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-2 text-left text-gray-700 font-semibold">#</th>
                            <th className="px-4 py-2 text-left text-gray-700 font-semibold">Matrícula</th>
                            <th className="px-4 py-2 text-left text-gray-700 font-semibold">Fecha</th>
                          </tr>
                        </thead>
                        <tbody>
                          {groupEnrollments.map((enrollment, idx) => (
                            <tr key={enrollment.id} className="border-t">
                              <td className="px-4 py-2">{idx + 1}</td>
                              <td className="px-4 py-2 font-semibold">{enrollment.matricula}</td>
                              <td className="px-4 py-2 text-gray-600">
                                {new Date(enrollment.fecha).toLocaleString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">No hay inscripciones aún</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Vista de Configuración
  if (view === 'config') {
    return (
      <div className="min-h-screen bg-gray-100 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-800">Configuración de Grupos</h1>
              <button
                onClick={() => setView('admin')}
                className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition"
              >
                Volver
              </button>
            </div>
          </div>

          <div className="space-y-6">
            {groups.map(group => (
              <div key={group.id} className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Configurar Grupo {group.id}</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Nombre del Grupo</label>
                    <input
                      type="text"
                      value={group.label}
                      onChange={(e) => handleUpdateGroup(group.id, 'label', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Límite de Personas</label>
                    <input
                      type="number"
                      value={group.limite}
                      onChange={(e) => handleUpdateGroup(group.id, 'limite', parseInt(e.target.value))}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Mensaje de Confirmación</label>
                    <textarea
                      value={group.message}
                      onChange={(e) => handleUpdateGroup(group.id, 'message', e.target.value)}
                      rows="3"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Link del Grupo</label>
                    <input
                      type="text"
                      value={group.link}
                      onChange={(e) => handleUpdateGroup(group.id, 'link', e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={handleAddGroup}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              + Agregar Nuevo Grupo
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default GroupAffiliationApp;