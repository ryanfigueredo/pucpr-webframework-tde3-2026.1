import { useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";

const UPLOAD_URL = "http://localhost:3001/upload";
const TIPOS_PERMITIDOS = ["image/jpeg", "image/png", "image/gif", "image/webp"];
const MAX_TAMANHO = 5 * 1024 * 1024;

export default function UploadPage() {
  const { token } = useAuth();
  const inputRef = useRef(null);

  const [arquivo, setArquivo] = useState(null);
  const [preview, setPreview] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [urlFinal, setUrlFinal] = useState(null);
  const [erro, setErro] = useState(null);
  const [dragging, setDragging] = useState(false);

  function selecionarArquivo(file) {
    setErro(null);
    setUrlFinal(null);

    if (!file) return;

    if (!TIPOS_PERMITIDOS.includes(file.type)) {
      setErro("Formato inválido. Use JPG, PNG, GIF ou WebP.");
      return;
    }

    if (file.size > MAX_TAMANHO) {
      setErro("Arquivo muito grande. Máximo: 5MB.");
      return;
    }

    setPreview(URL.createObjectURL(file));
    setArquivo(file);
  }

  function limpar() {
    if (preview) URL.revokeObjectURL(preview);
    setArquivo(null);
    setPreview(null);
    setErro(null);
    setUrlFinal(null);
  }

  async function enviar() {
    if (!arquivo) return;

    const formData = new FormData();
    formData.append("imagem", arquivo);

    setEnviando(true);
    setErro(null);

    try {
      const response = await fetch(UPLOAD_URL, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.erro || "Erro ao enviar imagem.");
      }

      const data = await response.json();
      setUrlFinal(data.url);
    } catch (err) {
      setErro(err.message);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Upload de Imagem</h1>
        <p className="text-sm text-gray-500 mt-1">
          Selecione ou arraste uma imagem para enviar
        </p>
      </div>

      <div
        className={`relative border-2 border-dashed rounded-2xl flex items-center justify-center min-h-[220px] transition-all cursor-pointer
          ${dragging ? "border-indigo-400 bg-indigo-50" : "border-gray-300 bg-white hover:border-gray-400"}
          ${preview ? "border-solid border-gray-200 cursor-default" : ""}
        `}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          selecionarArquivo(e.dataTransfer.files[0]);
        }}
        onClick={() => !preview && inputRef.current.click()}
      >
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-full min-h-[220px] object-cover rounded-2xl" />
        ) : (
          <div className="text-center p-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-xl text-gray-400">+</span>
            </div>
            <p className="text-sm text-gray-600">
              Arraste uma imagem ou <span className="text-indigo-600 font-medium">clique aqui</span>
            </p>
            <p className="text-xs text-gray-400 mt-1">JPG, PNG, GIF, WebP — máx 5MB</p>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          className="hidden"
          onChange={(e) => {
            selecionarArquivo(e.target.files[0]);
            e.target.value = "";
          }}
        />
      </div>

      {erro && (
        <div className="mt-4 bg-red-50 text-red-600 text-sm p-3 rounded-xl border border-red-100">
          {erro}
        </div>
      )}

      {urlFinal && (
        <div className="mt-4 bg-green-50 text-green-700 text-sm p-3 rounded-xl border border-green-100">
          <p className="font-medium">Upload concluído!</p>
          <a href={urlFinal} target="_blank" rel="noreferrer" className="underline text-xs break-all">
            {urlFinal}
          </a>
        </div>
      )}

      {preview && !urlFinal && (
        <div className="flex gap-3 mt-4">
          <button
            onClick={enviar}
            disabled={enviando}
            className="flex-1 bg-indigo-600 text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition cursor-pointer"
          >
            {enviando ? "Enviando..." : "Enviar imagem"}
          </button>
          <button
            onClick={limpar}
            className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm hover:bg-gray-200 transition cursor-pointer"
          >
            Remover
          </button>
        </div>
      )}

      {urlFinal && (
        <button
          onClick={limpar}
          className="w-full mt-3 bg-gray-100 text-gray-600 py-2.5 rounded-xl text-sm hover:bg-gray-200 transition cursor-pointer"
        >
          Enviar outra imagem
        </button>
      )}
    </div>
  );
}
