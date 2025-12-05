"use client";

import { useRouter } from "next/navigation";
import Navbar from "@/components/custom/navbar";
import Footer from "@/components/custom/footer";
import { Clock, CheckCircle, HelpCircle } from "lucide-react";

export default function CheckoutPending() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-[#fbbf24]/30 to-[#f59e0b]/30 rounded-full flex items-center justify-center mx-auto mb-8">
            <Clock className="w-16 h-16 text-[#fbbf24]" />
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold mb-6">
            <span className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] bg-clip-text text-transparent">
              Pagamento Pendente
            </span>
          </h1>

          <p className="text-xl text-gray-300 mb-8">
            Seu pagamento está sendo processado
          </p>

          <div className="bg-gradient-to-br from-[#fbbf24]/20 to-[#f59e0b]/10 border border-[#fbbf24]/40 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              O que acontece agora?
            </h2>
            <div className="space-y-4 text-left max-w-md mx-auto">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#fbbf24] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold mb-1">PIX</p>
                  <p className="text-gray-300 text-sm">
                    Se você escolheu PIX, o pagamento será confirmado em até 1 hora após o pagamento
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#fbbf24] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold mb-1">Cartão de Crédito</p>
                  <p className="text-gray-300 text-sm">
                    Se você escolheu cartão, aguarde a aprovação da operadora (geralmente instantâneo)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#fbbf24] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-white font-semibold mb-1">Boleto</p>
                  <p className="text-gray-300 text-sm">
                    Se você escolheu boleto, o pagamento será confirmado em até 2 dias úteis
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-[#10b981]/20 rounded-2xl p-6 mb-8">
            <h3 className="text-lg font-bold text-white mb-3">
              📧 Você receberá um email quando:
            </h3>
            <div className="space-y-2 text-gray-300">
              <p>✓ Seu pagamento for confirmado</p>
              <p>✓ Sua assinatura for ativada</p>
              <p>✓ Seus cupons estiverem disponíveis</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              onClick={() => router.push("/painel")}
              className="px-8 py-4 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-xl font-bold text-lg shadow-2xl shadow-[#10b981]/50 hover:shadow-[#10b981]/70 transition-all transform hover:scale-105"
            >
              Ir para o Painel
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
              <h3 className="text-lg font-bold text-white">Dúvidas sobre seu pagamento?</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Entre em contato conosco pelo WhatsApp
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
