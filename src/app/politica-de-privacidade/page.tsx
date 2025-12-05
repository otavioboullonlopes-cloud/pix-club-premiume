import Link from "next/link";
import Navbar from "@/components/custom/navbar";
import Footer from "@/components/custom/footer";
import { ArrowLeft, Shield } from "lucide-react";

export default function PoliticaDePrivacidade() {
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
              <Shield className="w-8 h-8 text-[#10b981]" />
            </div>
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-2">
                Política de Privacidade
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
                O PIX CLUB PREMIUM respeita sua privacidade e trata seus dados
                conforme a LGPD.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                1. Dados Coletados
              </h2>
              <ul className="list-disc list-inside text-gray-300 leading-relaxed mb-8 space-y-2">
                <li>Nome</li>
                <li>E-mail</li>
                <li>Telefone</li>
                <li>
                  Dados de pagamento (processados por terceiros, não
                  armazenamos)
                </li>
                <li>Acessos, logins e interações dentro da plataforma</li>
              </ul>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                2. Finalidade
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Usamos seus dados para:
              </p>
              <ul className="list-disc list-inside text-gray-300 leading-relaxed mb-8 space-y-2">
                <li>Gerenciar sua assinatura</li>
                <li>Conceder acesso ao clube</li>
                <li>Comunicar informações importantes</li>
                <li>Garantir funcionamento e segurança da plataforma</li>
              </ul>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                3. Compartilhamento
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Seus dados não são vendidos.
                <br />
                São compartilhados apenas com:
              </p>
              <ul className="list-disc list-inside text-gray-300 leading-relaxed mb-8 space-y-2">
                <li>Plataforma de pagamento</li>
                <li>Sistema de autenticação</li>
                <li>Fornecedores de hospedagem e infraestrutura</li>
              </ul>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                4. Segurança
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Utilizamos medidas de proteção como criptografia, autenticação e
                monitoramento.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                5. Direitos do Usuário
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                O usuário pode solicitar:
              </p>
              <ul className="list-disc list-inside text-gray-300 leading-relaxed mb-8 space-y-2">
                <li>Acesso</li>
                <li>Correção</li>
                <li>Exclusão</li>
                <li>Portabilidade</li>
                <li>Revogação de consentimento</li>
              </ul>

              <p className="text-gray-300 leading-relaxed mb-8">
                Solicite por: [seu e-mail]
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                6. Proibições
              </h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                É expressamente proibido:
              </p>
              <ul className="list-disc list-inside text-gray-300 leading-relaxed mb-8 space-y-2">
                <li>Utilizar dados de outros usuários sem autorização</li>
                <li>Compartilhar ou vender informações obtidas na plataforma</li>
                <li>Tentar acessar sistemas ou dados sem permissão</li>
                <li>Realizar engenharia reversa ou tentativas de invasão</li>
                <li>Usar bots, scripts ou automações não autorizadas</li>
                <li>Coletar dados de forma automatizada (scraping)</li>
                <li>Criar perfis falsos ou usar identidades de terceiros</li>
                <li>Violar a privacidade de outros membros do clube</li>
              </ul>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                7. Cookies e Tecnologias Similares
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Utilizamos cookies essenciais para o funcionamento da plataforma,
                análise de uso e melhorias na experiência do usuário. Você pode
                gerenciar suas preferências de cookies nas configurações do seu
                navegador.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                8. Retenção de Dados
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Mantemos seus dados pelo período necessário para cumprir as
                finalidades descritas nesta política, ou conforme exigido por lei.
                Após o cancelamento da assinatura, seus dados podem ser mantidos
                por até 5 anos para fins legais e contábeis.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                9. Alterações nesta Política
              </h2>
              <p className="text-gray-300 leading-relaxed mb-8">
                Podemos atualizar esta Política de Privacidade periodicamente.
                Notificaremos você sobre mudanças significativas por e-mail ou
                através de aviso na plataforma.
              </p>

              <h2 className="text-2xl font-bold text-white mt-12 mb-6">
                10. Contato
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Para questões relacionadas à privacidade e proteção de dados,
                entre em contato através do e-mail: [seu e-mail]
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
