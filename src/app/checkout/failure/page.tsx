"use client";

import { useRouter } from "next/navigation";
import Navbar from "@/components/custom/navbar";
import Footer from "@/components/custom/footer";
import { XCircle, ArrowLeft, HelpCircle } from "lucide-react";

export default function CheckoutFailure() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-red-500/30 to-red-600/30 rounded-full flex items-center justify-center mx-auto mb-8">
            <XCircle className="w-16 h-16 text-red-500" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              Pagamento Não Aprovado
            </span>
          </h1>

          <p className="text-xl text-gray-300 mb-8">
            Infelizmente não conseguimos processar seu pagamento
          </p>

          <div className="bg-white/5 border border-red-500/20 rounded-2xl p-8 mb-8">
            <h2 className="text-xl font-bold text-white mb-4">
              Possíveis motivos:
            </h2>
            <div className="space-y-3 text-left max-w-md mx-auto text-gray-300">
              <div className="flex items-start gap-3">
                <span className="text-red-500">•</span>
                <span>Saldo insuficiente ou limite do cartão excedido</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-500">•</span>
                <span>Dados do cartão incorretos ou inválidos</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-500">•</span>
                <span>Cartão bloqueado ou com restrições</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-red-500">•</span>
                <span>Problema temporário com a operadora</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              onClick={() => router.push("/checkout?plan=mensal")}
              className="px-8 py-4 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-xl font-bold text-lg shadow-2xl shadow-[#10b981]/50 hover:shadow-[#10b981]/70 transition-all transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <ArrowLeft className="w-5 h-5" />
              Tentar Novamente
            </button>
            <button
              onClick={() => router.push("/")}
              className="px-8 py-4 bg-white/5 border border-[#10b981]/30 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
            >
              Voltar ao Início
            </button>
          </div>

          <div className="bg-[#10b981]/10 border border-[#10b981]/30 rounded-xl p-6">
            <div className="flex items-center justify-center gap-3 mb-3">
              <HelpCircle className="w-6 h-6 text-[#10b981]" />
              <h3 className="text-lg font-bold text-white">Precisa de ajuda?</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Nossa equipe está pronta para ajudar você
            </p>
            <a
              href="https://wa.me/5511999959610"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] rounded-lg font-semibold hover:bg-[#20BA5A] transition-colors"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
