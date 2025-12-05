import Link from "next/link";
import Navbar from "@/components/custom/navbar";
import Footer from "@/components/custom/footer";
import { ArrowLeft, FileText } from "lucide-react";

export default function TermosDeUso() {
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
              <FileText className="w-8 h-8 text-[#10b981]" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-2">
                Termos de Uso
              </h1>
              <p className="text-gray-400">PIX CLUB PREMIUM</p>
            </div>
          </div>

          <div className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-[#10b981]/30 rounded-3xl p-8 sm:p-12">
            <p className="text-gray-400 mb-8 text-sm">
              Última atualização: DD/MM/2025
            </p>

            <div className="prose prose-invert prose-lg max-w-none">
              <p className="text-gray-300 leading-relaxed mb-8">
                Bem-vindo ao PIX CLUB PREMIUM.
                <br />
                Ao acessar e utilizar este site, o usuário declara que leu,
                compreendeu e concorda integralmente com estes Termos de Uso.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                1. Sobre o PIX CLUB PREMIUM
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                O PIX CLUB PREMIUM é um clube de assinaturas digitais que
                oferece acesso a conteúdos, vantagens internas e participação em
                distribuições internas realizadas exclusivamente entre
                assinantes ativos. Não se trata de loteria, aposta, rifa,
                concurso ou qualquer modalidade sujeita a autorização
                governamental.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                2. Assinatura
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                2.1. O acesso ao clube é concedido mediante assinatura paga, nos
                planos disponíveis na plataforma.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                2.2. O usuário é responsável por manter seu e-mail, telefone e
                dados corretos na plataforma.
              </p>
              <p className="text-gray-300 leading-relaxed mb-8">
                2.3. O não pagamento ou atraso cancela automaticamente o acesso
                aos benefícios.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                3. Distribuições do Clube
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                3.1. As distribuições internas são realizadas diariamente (PIX
                DIÁRIO), além das distribuições especiais semanais e mensais,
                exclusivamente entre assinantes ativos.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                3.2. A participação ocorre de forma automática após confirmação
                da assinatura.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                3.3. Não há promessa de recebimento mínimo, retorno financeiro
                garantido, lucro ou qualquer forma de rendimento.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                3.4. As dinâmicas do clube consistem em participações internas
                entre assinantes, não configurando loteria, aposta, rifa ou
                operação financeira.
              </p>
              <p className="text-gray-300 leading-relaxed mb-8">
                3.5. A divulgação de valores, datas ou quantidades relacionadas
                às distribuições é meramente informativa e pode ser ajustada sem
                aviso prévio.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                4. Conduta do Usuário
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                É proibido:
              </p>
              <ul className="list-disc list-inside text-gray-300 leading-relaxed mb-8 space-y-2">
                <li>Utilizar informações do clube para fins ilícitos.</li>
                <li>
                  Repassar, divulgar ou comercializar acesso à plataforma.
                </li>
                <li>Criar múltiplas contas para obter vantagem indevida.</li>
                <li>Tentar manipular resultados ou distribuições.</li>
              </ul>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                5. Cancelamento
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                O usuário pode solicitar cancelamento a qualquer momento, porém
                não há estorno proporcional de períodos já utilizados (ver
                Política de Reembolso).
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                6. Modificações
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                O PIX CLUB PREMIUM pode alterar estes Termos a qualquer momento,
                mediante atualização nesta página.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                7. Contato
              </h2>
              <p className="text-gray-300 leading-relaxed mb-2">
                E-mail de suporte: [colocar seu e-mail]
              </p>
              <p className="text-gray-300 leading-relaxed">
                Atendimento via WhatsApp: [colocar número]
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
