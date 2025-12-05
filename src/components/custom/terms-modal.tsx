"use client";

import { useState } from "react";
import Link from "next/link";
import { X, CheckCircle } from "lucide-react";

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
}

export default function TermsModal({
  isOpen,
  onClose,
  onAccept,
}: TermsModalProps) {
  const [isChecked, setIsChecked] = useState(false);

  if (!isOpen) return null;

  const handleAccept = () => {
    if (isChecked) {
      onAccept();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border-2 border-[#10b981]/40 rounded-3xl shadow-2xl shadow-[#10b981]/20 overflow-hidden">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#10b981]/20 to-[#059669]/20 border-b border-[#10b981]/30 p-8">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Fechar"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#10b981] to-[#059669] rounded-2xl flex items-center justify-center shadow-lg">
              <CheckCircle className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Termos e Condições
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                Leia e aceite para continuar
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <p className="text-gray-300 leading-relaxed mb-6">
            Antes de prosseguir com sua assinatura no{" "}
            <span className="text-[#10b981] font-semibold">
              PIX CLUB PREMIUM
            </span>
            , é importante que você leia e concorde com nossos documentos
            legais:
          </p>

          {/* Links para documentos */}
          <div className="space-y-3 mb-8">
            <Link
              href="/termos-de-uso"
              target="_blank"
              className="block px-5 py-4 bg-white/5 hover:bg-white/10 border border-[#10b981]/30 hover:border-[#10b981]/50 rounded-xl transition-all group"
            >
              <span className="text-white font-semibold group-hover:text-[#10b981] transition-colors">
                📄 Termos de Uso
              </span>
            </Link>
            <Link
              href="/politica-de-privacidade"
              target="_blank"
              className="block px-5 py-4 bg-white/5 hover:bg-white/10 border border-[#10b981]/30 hover:border-[#10b981]/50 rounded-xl transition-all group"
            >
              <span className="text-white font-semibold group-hover:text-[#10b981] transition-colors">
                🔒 Política de Privacidade
              </span>
            </Link>
            <Link
              href="/politica-de-reembolso"
              target="_blank"
              className="block px-5 py-4 bg-white/5 hover:bg-white/10 border border-[#10b981]/30 hover:border-[#10b981]/50 rounded-xl transition-all group"
            >
              <span className="text-white font-semibold group-hover:text-[#10b981] transition-colors">
                💳 Política de Reembolso
              </span>
            </Link>
            <Link
              href="/regras-do-clube"
              target="_blank"
              className="block px-5 py-4 bg-white/5 hover:bg-white/10 border border-[#10b981]/30 hover:border-[#10b981]/50 rounded-xl transition-all group"
            >
              <span className="text-white font-semibold group-hover:text-[#10b981] transition-colors">
                📋 Regras Oficiais do Clube
              </span>
            </Link>
          </div>

          {/* Checkbox */}
          <label className="flex items-start gap-4 p-5 bg-gradient-to-r from-[#10b981]/10 to-[#059669]/10 border border-[#10b981]/30 rounded-xl cursor-pointer hover:border-[#10b981]/50 transition-all mb-6">
            <input
              type="checkbox"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-2 border-[#10b981] bg-transparent checked:bg-[#10b981] focus:ring-2 focus:ring-[#10b981]/50 cursor-pointer"
            />
            <span className="text-gray-300 leading-relaxed flex-1">
              Li e aceito os{" "}
              <Link
                href="/termos-de-uso"
                target="_blank"
                className="text-[#10b981] hover:text-[#059669] font-semibold underline"
              >
                Termos de Uso
              </Link>
              ,{" "}
              <Link
                href="/politica-de-privacidade"
                target="_blank"
                className="text-[#10b981] hover:text-[#059669] font-semibold underline"
              >
                Política de Privacidade
              </Link>
              ,{" "}
              <Link
                href="/politica-de-reembolso"
                target="_blank"
                className="text-[#10b981] hover:text-[#059669] font-semibold underline"
              >
                Política de Reembolso
              </Link>{" "}
              e{" "}
              <Link
                href="/regras-do-clube"
                target="_blank"
                className="text-[#10b981] hover:text-[#059669] font-semibold underline"
              >
                Regras do Clube
              </Link>
              .
            </span>
          </label>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAccept}
              disabled={!isChecked}
              className={`flex-1 px-8 py-4 rounded-xl font-bold text-lg transition-all ${
                isChecked
                  ? "bg-gradient-to-r from-[#10b981] to-[#059669] hover:shadow-xl hover:shadow-[#10b981]/50 hover:scale-105"
                  : "bg-gray-600 cursor-not-allowed opacity-50"
              }`}
            >
              Aceitar e Continuar
            </button>
            <button
              onClick={onClose}
              className="flex-1 px-8 py-4 bg-white/10 hover:bg-white/20 border border-[#10b981]/30 rounded-xl font-bold text-lg transition-all"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
