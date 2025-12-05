"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/custom/navbar";
import Footer from "@/components/custom/footer";
import {
  CheckCircle,
  CreditCard,
  Shield,
  Zap,
  Star,
  Sparkles,
  Lock,
  Loader2,
} from "lucide-react";
import { createSubscriptionPreference } from "@/lib/mercadopago";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const plan = searchParams.get("plan") || "mensal";

  const [selectedPlan, setSelectedPlan] = useState(plan);
  const [wantsPremiumPlus, setWantsPremiumPlus] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Dados do formulário
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cpf: "",
  });

  const plans = {
    mensal: {
      name: "Plano Mensal",
      price: 14.9,
      period: "mês",
      cupons: "1 cupom por dia",
      features: [
        "1 cupom por dia",
        "Todos os sorteios",
        "Sem fidelidade",
        "Suporte via chat",
      ],
    },
    trimestral: {
      name: "Plano Trimestral",
      price: 79.0,
      period: "3 meses",
      cupons: "4 cupons por dia",
      features: [
        "4 cupons por dia",
        "Acesso prioritário",
        "1 sorteio extra/mês",
        "Suporte prioritário",
      ],
      discount: "47% OFF",
    },
    anual: {
      name: "Plano Anual",
      price: 149.0,
      period: "ano",
      cupons: "6 cupons por dia",
      features: [
        "6 cupons por dia",
        "12 sorteios especiais",
        "Suporte VIP 24/7",
        "Bônus exclusivos",
      ],
      discount: "75% OFF",
    },
  };

  const currentPlan = plans[selectedPlan as keyof typeof plans];
  const premiumPlusPrice = 9.9;
  const totalPrice = wantsPremiumPlus
    ? currentPlan.price + premiumPlusPrice
    : currentPlan.price;

  useEffect(() => {
    // Mostrar modal de upgrade após 2 segundos
    const timer = setTimeout(() => {
      if (!wantsPremiumPlus) {
        setShowUpgradeModal(true);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [wantsPremiumPlus]);

  const handlePayment = async () => {
    // Validar formulário
    if (!formData.name || !formData.email || !formData.cpf) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert("Por favor, insira um email válido.");
      return;
    }

    setIsProcessing(true);

    try {
      // Criar preferência de pagamento no Mercado Pago
      const response = await createSubscriptionPreference(
        selectedPlan as any,
        wantsPremiumPlus,
        formData.email,
        formData.name
      );

      if (response.success && response.initPoint) {
        // Redirecionar para o checkout do Mercado Pago
        window.location.href = response.initPoint;
      } else {
        console.error("Resposta da API:", response);
        throw new Error(response.error || "Erro ao criar preferência de pagamento");
      }
    } catch (error) {
      console.error("Erro ao processar pagamento:", error);
      alert("Erro ao processar pagamento. Por favor, tente novamente.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Finalize sua
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#10b981] to-[#fbbf24] bg-clip-text text-transparent">
                Assinatura
              </span>
            </h1>
            <p className="text-xl text-gray-400">
              Você está a um passo de começar a ganhar PIX todos os dias
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Coluna Esquerda - Resumo do Pedido */}
            <div className="space-y-6">
              {/* Plano Selecionado */}
              <div className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-[#10b981]/30 rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Seu Plano
                </h2>

                <div className="bg-gradient-to-br from-[#10b981]/20 to-[#059669]/10 border border-[#10b981]/40 rounded-2xl p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {currentPlan.name}
                      </h3>
                      <p className="text-gray-400">{currentPlan.cupons}</p>
                    </div>
                    {currentPlan.discount && (
                      <div className="px-3 py-1 bg-[#fbbf24] rounded-full text-sm font-bold">
                        {currentPlan.discount}
                      </div>
                    )}
                  </div>

                  <div className="text-3xl font-extrabold text-[#10b981] mb-4">
                    R$ {currentPlan.price.toFixed(2)}
                    <span className="text-lg text-gray-400 font-normal">
                      /{currentPlan.period}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {currentPlan.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Opção de Upgrade Premium+ */}
                <div
                  className={`border-2 rounded-2xl p-6 cursor-pointer transition-all ${
                    wantsPremiumPlus
                      ? "border-[#fbbf24] bg-gradient-to-br from-[#fbbf24]/20 to-[#f59e0b]/10"
                      : "border-[#10b981]/30 bg-white/5 hover:border-[#10b981]/50"
                  }`}
                  onClick={() => setWantsPremiumPlus(!wantsPremiumPlus)}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 ${
                        wantsPremiumPlus
                          ? "border-[#fbbf24] bg-[#fbbf24]"
                          : "border-gray-500"
                      }`}
                    >
                      {wantsPremiumPlus && (
                        <CheckCircle className="w-4 h-4 text-black" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Star className="w-5 h-5 text-[#fbbf24]" />
                        <h3 className="text-xl font-bold text-white">
                          Adicionar Premium+
                        </h3>
                        <span className="px-2 py-1 bg-[#fbbf24] rounded-full text-xs font-bold text-black">
                          RECOMENDADO
                        </span>
                      </div>
                      <p className="text-[#10b981] font-bold text-lg mb-3">
                        + R$ 9,90/mês
                      </p>
                      <div className="space-y-2 text-sm text-gray-300">
                        <div className="flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-[#fbbf24]" />
                          <span>2 entradas nas distribuições (dobro!)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-[#fbbf24]" />
                          <span>Prioridade nas distribuições</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Star className="w-4 h-4 text-[#fbbf24]" />
                          <span>1 distribuição semanal exclusiva</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Shield className="w-4 h-4 text-[#fbbf24]" />
                          <span>Suporte prioritário</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div className="mt-6 pt-6 border-t border-[#10b981]/20">
                  <div className="flex items-center justify-between text-2xl font-bold">
                    <span className="text-white">Total:</span>
                    <span className="text-[#10b981]">
                      R$ {totalPrice.toFixed(2)}
                    </span>
                  </div>
                  {wantsPremiumPlus && (
                    <p className="text-sm text-gray-400 mt-2 text-right">
                      Plano + Premium+ por {currentPlan.period}
                    </p>
                  )}
                </div>
              </div>

              {/* Garantias */}
              <div className="bg-gradient-to-b from-white/5 to-transparent border border-[#10b981]/20 rounded-2xl p-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="flex flex-col items-center text-center">
                    <Shield className="w-8 h-8 text-[#10b981] mb-2" />
                    <span className="text-sm text-gray-300">
                      Garantia 7 dias
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <Lock className="w-8 h-8 text-[#10b981] mb-2" />
                    <span className="text-sm text-gray-300">
                      Pagamento seguro
                    </span>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <CheckCircle className="w-8 h-8 text-[#10b981] mb-2" />
                    <span className="text-sm text-gray-300">
                      Sem fidelidade
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna Direita - Formulário de Pagamento */}
            <div className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-[#10b981]/30 rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <CreditCard className="w-7 h-7 text-[#10b981]" />
                Dados para Pagamento
              </h2>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                {/* Nome Completo */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    placeholder="João da Silva"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-[#10b981]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#10b981] transition-colors"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-[#10b981]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#10b981] transition-colors"
                    required
                  />
                </div>

                {/* CPF */}
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    CPF *
                  </label>
                  <input
                    type="text"
                    placeholder="000.000.000-00"
                    value={formData.cpf}
                    onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-[#10b981]/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#10b981] transition-colors"
                    required
                  />
                </div>

                {/* Informação sobre métodos de pagamento */}
                <div className="bg-[#10b981]/10 border border-[#10b981]/30 rounded-xl p-4">
                  <p className="text-sm text-gray-300 text-center">
                    💳 Você será redirecionado para o <strong>Mercado Pago</strong> para escolher entre <strong>PIX</strong> ou <strong>Cartão de Crédito</strong>
                  </p>
                </div>

                {/* Botão de Pagamento */}
                <button
                  type="button"
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full px-8 py-5 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-2xl font-bold text-xl shadow-2xl shadow-[#10b981]/50 hover:shadow-[#10b981]/70 transition-all transform hover:scale-105 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <Lock className="w-6 h-6" />
                      Ir para Pagamento - R$ {totalPrice.toFixed(2)}
                    </>
                  )}
                </button>

                <p className="text-xs text-gray-400 text-center">
                  Ao finalizar, você concorda com nossos Termos de Uso e
                  Política de Privacidade
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Modal de Upgrade Premium+ */}
      {showUpgradeModal && !wantsPremiumPlus && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] border-2 border-[#fbbf24] rounded-3xl p-8 max-w-2xl w-full relative animate-in fade-in zoom-in duration-300">
            {/* Close Button */}
            <button
              onClick={() => setShowUpgradeModal(false)}
              className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#fbbf24]/20 to-[#f59e0b]/20 border border-[#fbbf24]/40 rounded-full mb-6">
              <Star className="w-4 h-4 text-[#fbbf24]" />
              <span className="text-sm font-semibold text-[#fbbf24]">
                OFERTA EXCLUSIVA
              </span>
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
              <span className="bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] bg-clip-text text-transparent">
                Ative seu Premium+
              </span>
            </h2>

            <p className="text-xl text-gray-300 mb-8">
              Desbloqueie vantagens exclusivas e{" "}
              <span className="text-[#10b981] font-bold">
                dobre suas chances
              </span>{" "}
              de ganhar!
            </p>

            {/* Benefícios */}
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: Sparkles,
                  title: "Participação Dobrada",
                  desc: "2 entradas em cada distribuição diária",
                },
                {
                  icon: Zap,
                  title: "Prioridade Total",
                  desc: "Seja processado primeiro em todas as distribuições",
                },
                {
                  icon: Star,
                  title: "Distribuição Exclusiva",
                  desc: "1 sorteio semanal apenas para Premium+",
                },
                {
                  icon: Shield,
                  title: "Suporte Prioritário",
                  desc: "Atendimento VIP com resposta imediata",
                },
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-white/5 border border-[#fbbf24]/20 rounded-xl p-4"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-[#fbbf24]/30 to-[#f59e0b]/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-6 h-6 text-[#fbbf24]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-gray-400">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Preço */}
            <div className="bg-gradient-to-br from-[#10b981]/20 to-[#059669]/10 border border-[#10b981]/40 rounded-2xl p-6 mb-8 text-center">
              <p className="text-gray-300 mb-2">Adicione por apenas</p>
              <div className="text-5xl font-extrabold text-[#10b981] mb-2">
                R$ 9,90
                <span className="text-xl text-gray-400 font-normal">/mês</span>
              </div>
              <p className="text-sm text-gray-400">
                Valor adicional ao seu plano atual
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => {
                  setWantsPremiumPlus(true);
                  setShowUpgradeModal(false);
                }}
                className="flex-1 px-8 py-4 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] rounded-xl font-bold text-lg shadow-2xl shadow-[#fbbf24]/50 hover:shadow-[#fbbf24]/70 transition-all transform hover:scale-105 flex items-center justify-center gap-3"
              >
                <Star className="w-5 h-5" />
                Sim, Quero Premium+!
              </button>
              <button
                onClick={() => setShowUpgradeModal(false)}
                className="flex-1 px-8 py-4 bg-white/5 border border-[#10b981]/30 rounded-xl font-bold text-lg hover:bg-white/10 transition-all"
              >
                Continuar sem Premium+
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#10b981] animate-spin" />
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
}
