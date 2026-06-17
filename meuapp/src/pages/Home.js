import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { autenticado } = useAuth();

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-10">
        <span className="text-xs font-semibold tracking-widest uppercase text-indigo-500">
          Trabalho de Disciplina
        </span>
        <h1 className="text-4xl font-extrabold text-gray-900 mt-2 leading-tight">
          Integração com API, Upload e Segurança
        </h1>
        <p className="text-lg text-gray-500 mt-3 leading-relaxed">
          Projeto React demonstrando consumo de API REST, autenticação JWT com Context API e upload de imagens com preview e drag-and-drop.
        </p>
      </div>

      <div className="space-y-4">
        <Link
          to={autenticado ? "/usuarios" : "/login"}
          className="block group bg-white border border-gray-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-lg transition-all duration-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                Consumo de API REST
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Fetch na JSONPlaceholder API com listagem dinâmica de usuários, loading state e tratamento de erros.
              </p>
            </div>
            <span className="text-xs font-medium bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full whitespace-nowrap ml-4">
              Ver usuários
            </span>
          </div>
        </Link>

        <Link
          to="/login"
          className="block group bg-white border border-gray-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-lg transition-all duration-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                Autenticação JWT
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Login simulado com token JWT, persistência via localStorage e proteção de rotas com Context API.
              </p>
            </div>
            <span className="text-xs font-medium bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full whitespace-nowrap ml-4">
              Fazer login
            </span>
          </div>
        </Link>

        <Link
          to={autenticado ? "/upload" : "/login"}
          className="block group bg-white border border-gray-200 rounded-2xl p-6 hover:border-indigo-300 hover:shadow-lg transition-all duration-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                Upload de Imagem
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Envio de imagens com preview, drag-and-drop, validação de tipo e tamanho antes do upload.
              </p>
            </div>
            <span className="text-xs font-medium bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full whitespace-nowrap ml-4">
              Enviar imagem
            </span>
          </div>
        </Link>
      </div>

      <div className="mt-10 flex items-center gap-3 text-xs text-gray-400">
        <span>React 19</span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span>Tailwind CSS</span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span>React Router</span>
        <span className="w-1 h-1 rounded-full bg-gray-300" />
        <span>Context API</span>
      </div>
    </div>
  );
}
