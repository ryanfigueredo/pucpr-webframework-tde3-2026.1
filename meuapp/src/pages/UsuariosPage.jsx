import { useEffect, useState } from "react";

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function buscarUsuarios() {
      try {
        const resposta = await fetch("https://jsonplaceholder.typicode.com/users");
        const dados = await resposta.json();
        setUsuarios(dados);
      } catch (erro) {
        console.log("Erro ao buscar usuarios:", erro);
      } finally {
        setLoading(false);
      }
    }

    buscarUsuarios();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 text-gray-400 text-sm">
        Carregando usuários...
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Usuários</h1>
        <p className="text-sm text-gray-500 mt-1">
          {usuarios.length} usuários carregados da JSONPlaceholder API
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
        {usuarios.map((user) => (
          <div key={user.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{user.name}</h3>
                <p className="text-sm text-gray-500 mt-0.5">{user.email.toLowerCase()}</p>
              </div>
              <div className="text-right">
                <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                  @{user.username}
                </span>
                <p className="text-xs text-gray-400 mt-1.5">{user.address.city}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
