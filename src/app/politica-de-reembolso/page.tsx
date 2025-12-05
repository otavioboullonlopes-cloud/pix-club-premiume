import Link from "next/link";
import Navbar from "@/components/custom/navbar";
import Footer from "@/components/custom/footer";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function PoliticaDeReembolso() {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[#10b981] hover:text-[#059669] mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar para o início
          </Link>

          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-[#10b981]/30 to-[#059669]/30 rounded-2xl flex items-center justify-center">
              <RefreshCw className="w-8 h-8 text-[#10b981]" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-2">
                Política de Reembolso
              </h1>
              <p className="text-gray-400">PIX CLUB PREMIUM</p>
            </div>
          </div>

          <div className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-[#10b981]/30 rounded-3xl p-8 sm:p-12">
            <p className="text-gray-400 mb-8 text-sm">
              Última atualização: DD/MM/2025
            </p>

            <div className="prose prose-invert prose-lg max-w-none">
              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                1. Assinaturas Digitais
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Por se tratar de serviço digital com acesso imediato, o PIX CLUB
                PREMIUM não oferece reembolso automático após ativação da
                assinatura.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                2. Cancelamentos
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                O usuário pode cancelar quando quiser, porém:
              </p>
              <ul className="list-disc list-inside text-gray-300 leading-relaxed mb-8 space-y-2">
                <li>
                  O cancelamento não gera estorno de períodos já utilizados.
                </li>
                <li>
                  O acesso permanece ativo até o fim do ciclo pago.
                </li>
              </ul>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                3. Casos Excepcionais
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Reembolsos podem ser analisados individualmente em caso de:
              </p>
              <ul className="list-disc list-inside text-gray-300 leading-relaxed mb-8 space-y-2">
                <li>Cobrança duplicada</li>
                <li>Erro técnico comprovado</li>
              </ul>

              <p className="text-gray-300 leading-relaxed">
                Solicite pelo e-mail: [seu e-mail]
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
