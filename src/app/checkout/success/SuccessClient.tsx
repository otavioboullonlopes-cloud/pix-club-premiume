"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { CheckCircle, Loader2, Sparkles } from "lucide-react";

export default function SuccessClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [isVerifying, setIsVerifying] = useState(true);

  useEffect(() => {
    // Simular verificação do pagamento
    const timer = setTimeout(() => {
      setIsVerifying(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        {isVerifying ? (
          <>
            <Loader2 className="w-20 h-20 text-[#10b981] mx-auto mb-8 animate-spin" />
            <h1 className="text-4xl font-bold text-white mb-4">
              Verificando seu pagamento...
            </h1>
            <p className="text-gray-400">
              Aguarde enquanto confirmamos sua assinatura
            </p>
          </>
        ) : (
          <>
            <div className="w-24 h-24 bg-gradient-to-br from-[#10b981]/30 to-[#059669]/30 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-16 h-16 text-[#10b981]" />
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-[#10b981] to-[#fbbf24] bg-clip-text text-transparent">
                Pagamento Aprovado!
              </span>
            </h1>

            <p className="text-xl text-gray-300 mb-8">
              Sua assinatura foi ativada com sucesso! 🎉
            </p>

            <div className="bg-gradient-to-br from-[#10b981]/20 to-[#059669]/10 border border-[#10b981]/40 rounded-2xl p-8 mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Sparkles className="w-6 h-6 text-[#fbbf24]" />
                <h2 className="text-2xl font-bold text-white">
                  Bem-vindo ao PIX CLUB PREMIUM!
                </h2>
              </div>
              <p className="text-gray-300 mb-6">
                Você já pode acessar seu painel e começar a participar dos sorteios
              </p>
              <div className="space-y-3 text-left max-w-md mx-auto">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300">Seus cupons já estão ativos</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300">Acesso liberado ao painel</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300">Participando de todos os sorteios</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/painel")}
                className="px-8 py-4 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-xl font-bold text-lg shadow-2xl shadow-[#10b981]/50 hover:shadow-[#10b981]/70 transition-all transform hover:scale-105"
              >
                Acessar Meu Painel
              </button>
              <button
                onClick={() => router.push("/")}
                className="px-8 py-4 bg-white/5 border border-[#10b981]/30 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
              >
                Voltar ao Início
              </button>
            </div>

            <p className="text-sm text-gray-400 mt-8">
              Enviamos um email de confirmação com todos os detalhes da sua assinatura
            </p>
          </>
        )}
      </div>
    </section>
  );
}
