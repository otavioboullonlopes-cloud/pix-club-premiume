"use client";

import Link from "next/link";
import Navbar from "@/components/custom/navbar";
import Footer from "@/components/custom/footer";
import TermsModal from "@/components/custom/terms-modal";
import {
  Trophy,
  Zap,
  Shield,
  Users,
  CheckCircle,
  Clock,
  TrendingUp,
  Gift,
  Star,
  ArrowRight,
  Sparkles,
  Target,
  ChevronDown,
  Lock,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [pendingPlanUrl, setPendingPlanUrl] = useState<string | null>(null);

  const handlePlanClick = (planUrl: string) => {
    setPendingPlanUrl(planUrl);
    setIsTermsModalOpen(true);
  };

  const handleTermsAccept = () => {
    setIsTermsModalOpen(false);
    if (pendingPlanUrl) {
      router.push(pendingPlanUrl);
      setPendingPlanUrl(null);
    }
  };

  const handleTermsClose = () => {
    setIsTermsModalOpen(false);
    setPendingPlanUrl(null);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 23, minutes: 59, seconds: 59 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const faqItems = [
    {
      question: "Como funciona o PIX CLUB PREMIUM?",
      answer:
        "É um clube de assinatura digital onde você recebe cupons automáticos todos os dias para participar de sorteios diários, semanais e mensais. Quanto maior o plano, mais cupons você recebe e maiores são suas chances de concorrer aos prêmios.",
    },
    {
      question: "Quais são as formas de pagamento?",
      answer:
        "Aceitamos PIX (aprovação instantânea), cartão de crédito e boleto bancário. Todos os pagamentos são processados de forma 100% segura com criptografia de ponta.",
    },
    {
      question: "Posso cancelar quando quiser?",
      answer:
        "Sim! Não há fidelidade. Você pode cancelar sua assinatura a qualquer momento direto no seu painel, sem taxas ou multas. Simples assim.",
    },
    {
      question: "Quando começo a participar após a assinatura?",
      answer:
        "Imediatamente! Assim que seu pagamento é confirmado, seus cupons são gerados automaticamente e você já pode acompanhar os próximos sorteios no seu painel exclusivo.",
    },
    {
      question: "Como recebo meu prêmio se eu for sorteado?",
      answer:
        "O pagamento é feito via PIX diretamente na sua conta cadastrada. O valor é transferido em até 24 horas após a confirmação do sorteio. Rápido, seguro e sem burocracia.",
    },
    {
      question: "Quantos sorteios acontecem por dia?",
      answer:
        "Realizamos 2 sorteios diários: um às 10h da manhã e outro às 22h da noite, além de sorteios semanais especiais e um grande sorteio mensal com prêmios ainda maiores.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#10b981]/10 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#10b981]/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-[#fbbf24]/20 rounded-full blur-3xl pointer-events-none animate-pulse" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#10b981]/20 to-[#059669]/20 border border-[#10b981]/40 rounded-full mb-8 animate-pulse shadow-lg shadow-[#10b981]/20">
              <Sparkles className="w-4 h-4 text-[#fbbf24]" />
              <span className="text-sm font-semibold text-[#10b981]">
                +10.000 membros participando
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold mb-8 leading-[1.1] tracking-tight">
              <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                Participe de
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#10b981] via-[#059669] to-[#fbbf24] bg-clip-text text-transparent">
                distribuições diárias
              </span>
              <br />
              <span className="bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent">
                de PIX
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl lg:text-3xl text-gray-300 mb-4 max-w-3xl mx-auto font-light leading-relaxed">
              Um clube de assinatura onde você concorre a prêmios todos os dias, de forma simples, transparente e segura
            </p>

            <p className="text-lg sm:text-xl text-[#10b981] mb-12 font-semibold">
              Planos a partir de{" "}
              <span className="text-2xl sm:text-3xl font-bold">R$ 14,90</span>
              /mês
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center mb-16">
              <Link
                href="/sorteio-gratis"
                className="group w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-[#10b981] via-[#059669] to-[#10b981] bg-size-200 bg-pos-0 hover:bg-pos-100 rounded-2xl font-bold text-xl shadow-2xl shadow-[#10b981]/50 hover:shadow-[#10b981]/70 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
              >
                <Gift className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                Quero Participar Grátis Agora
              </Link>
              <Link
                href="#como-funciona"
                className="w-full sm:w-auto px-10 py-5 bg-white/5 backdrop-blur-sm border-2 border-[#10b981]/40 rounded-2xl font-bold text-xl hover:bg-white/10 hover:border-[#10b981]/60 transition-all flex items-center justify-center gap-3"
              >
                Ver Como Funciona
                <ArrowRight className="w-6 h-6" />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-[#10b981]/30 rounded-2xl p-8 hover:border-[#10b981]/50 transition-all hover:scale-105 shadow-xl">
                <Users className="w-10 h-10 text-[#10b981] mx-auto mb-3" />
                <div className="text-4xl font-extrabold text-white mb-2">
                  10.000+
                </div>
                <div className="text-gray-300 font-medium">Membros Ativos</div>
              </div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-[#fbbf24]/30 rounded-2xl p-8 hover:border-[#fbbf24]/50 transition-all hover:scale-105 shadow-xl">
                <TrendingUp className="w-10 h-10 text-[#fbbf24] mx-auto mb-3" />
                <div className="text-4xl font-extrabold text-white mb-2">
                  R$ 250K+
                </div>
                <div className="text-gray-300 font-medium">
                  Distribuídos em Prêmios
                </div>
              </div>
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-[#10b981]/30 rounded-2xl p-8 hover:border-[#10b981]/50 transition-all hover:scale-105 shadow-xl">
                <Trophy className="w-10 h-10 text-[#10b981] mx-auto mb-3" />
                <div className="text-4xl font-extrabold text-white mb-2">
                  2x/dia
                </div>
                <div className="text-gray-300 font-medium">Sorteios Diários</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section
        id="como-funciona"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-black/30 to-transparent"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#10b981]/10 border border-[#10b981]/30 rounded-full mb-6">
              <Target className="w-4 h-4 text-[#10b981]" />
              <span className="text-sm font-semibold text-[#10b981]">
                Simples e Transparente
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Como Funciona o
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#10b981] to-[#fbbf24] bg-clip-text text-transparent">
                PIX CLUB PREMIUM
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              4 passos simples para você começar a participar hoje mesmo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                icon: Gift,
                title: "Cadastre-se Grátis",
                description:
                  "Crie sua conta em menos de 1 minuto e ganhe seu primeiro cupom gratuito para testar o sistema",
              },
              {
                step: "02",
                icon: Trophy,
                title: "Escolha seu Plano",
                description:
                  "Selecione entre Mensal, Trimestral ou Anual. Quanto maior o plano, mais cupons e maiores as chances",
              },
              {
                step: "03",
                icon: Zap,
                title: "Receba Cupons Automáticos",
                description:
                  "Seus cupons são gerados automaticamente todos os dias. Você não precisa fazer nada, só acompanhar",
              },
              {
                step: "04",
                icon: TrendingUp,
                title: "Concorra e Receba PIX",
                description:
                  "Acompanhe os sorteios em tempo real e, se sorteado, receba seu prêmio via PIX em até 24h direto na sua conta",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="relative bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-[#10b981]/30 rounded-3xl p-8 hover:border-[#10b981]/60 transition-all group hover:scale-105 shadow-xl"
              >
                {/* Step Number */}
                <div className="absolute -top-6 -left-6 w-16 h-16 bg-gradient-to-br from-[#10b981] via-[#059669] to-[#047857] rounded-2xl flex items-center justify-center font-black text-2xl shadow-2xl shadow-[#10b981]/50 border-4 border-[#0a0a0a]">
                  {item.step}
                </div>

                {/* Icon */}
                <div className="w-20 h-20 bg-gradient-to-br from-[#10b981]/30 to-[#059669]/30 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                  <item.icon className="w-10 h-10 text-[#10b981]" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {item.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Escolha o Plano
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#10b981] to-[#fbbf24] bg-clip-text text-transparent">
                Ideal para Você
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Quanto maior o plano, mais cupons você recebe e maiores são suas chances de concorrer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Plano Mensal */}
            <div className="bg-gradient-to-b from-white/5 to-transparent border border-[#10b981]/30 rounded-3xl p-8 hover:border-[#10b981]/60 transition-all hover:scale-105">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Plano Mensal
                </h3>
                <div className="text-5xl font-extrabold text-[#10b981] mb-2">
                  R$ 14,90
                </div>
                <p className="text-gray-400">por mês</p>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300">1 cupom por dia</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300">Todos os sorteios</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300">Sem fidelidade</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300">Suporte via chat</span>
                </div>
              </div>
              <button
                onClick={() => handlePlanClick("/checkout?plan=mensal")}
                className="block w-full px-6 py-4 bg-white/10 border border-[#10b981]/40 rounded-xl font-bold text-center hover:bg-white/20 transition-all"
              >
                Assinar Plano Mensal
              </button>
            </div>

            {/* Plano Trimestral - DESTAQUE */}
            <div className="relative bg-gradient-to-b from-[#10b981]/20 to-[#059669]/10 border-2 border-[#10b981] rounded-3xl p-8 hover:scale-105 transition-all shadow-2xl shadow-[#10b981]/30">
              {/* Badge Recomendado */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-[#fbbf24] to-[#f59e0b] rounded-full font-bold text-sm shadow-lg">
                ⭐ MAIS ESCOLHIDO
              </div>
              <div className="text-center mb-6 mt-4">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Plano Trimestral
                </h3>
                <div className="text-5xl font-extrabold text-[#10b981] mb-2">
                  R$ 79,00
                </div>
                <p className="text-gray-400">
                  por 3 meses{" "}
                  <span className="text-[#fbbf24] font-semibold">
                    (47% OFF)
                  </span>
                </p>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-white font-semibold">
                    4 cupons por dia
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-white font-semibold">
                    Acesso prioritário
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-white font-semibold">
                    1 sorteio extra/mês
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-white font-semibold">
                    Suporte prioritário
                  </span>
                </div>
              </div>
              <button
                onClick={() => handlePlanClick("/checkout?plan=trimestral")}
                className="block w-full px-6 py-4 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-xl font-bold text-center shadow-xl hover:shadow-2xl transition-all"
              >
                Assinar Plano Trimestral
              </button>
            </div>

            {/* Plano Anual */}
            <div className="bg-gradient-to-b from-white/5 to-transparent border border-[#10b981]/30 rounded-3xl p-8 hover:border-[#10b981]/60 transition-all hover:scale-105">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Plano Anual
                </h3>
                <div className="text-5xl font-extrabold text-[#10b981] mb-2">
                  R$ 149,00
                </div>
                <p className="text-gray-400">
                  por ano{" "}
                  <span className="text-[#fbbf24] font-semibold">(75% OFF)</span>
                </p>
              </div>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300 font-semibold">
                    6 cupons por dia
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300 font-semibold">
                    12 sorteios especiais
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300 font-semibold">
                    Suporte VIP 24/7
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-[#10b981] flex-shrink-0" />
                  <span className="text-gray-300 font-semibold">
                    Bônus exclusivos
                  </span>
                </div>
              </div>
              <button
                onClick={() => handlePlanClick("/checkout?plan=anual")}
                className="block w-full px-6 py-4 bg-white/10 border border-[#10b981]/40 rounded-xl font-bold text-center hover:bg-white/20 transition-all"
              >
                Assinar Plano Anual
              </button>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/planos"
              className="inline-flex items-center gap-2 text-[#10b981] hover:text-[#059669] font-semibold text-lg transition-colors"
            >
              Ver comparação completa dos planos
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black/30 via-black/50 to-black/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Histórias de
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#10b981] to-[#fbbf24] bg-clip-text text-transparent">
                Membros Premiados
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Veja o que nossos membros estão dizendo sobre o PIX CLUB PREMIUM
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Silva",
                city: "São Paulo, SP",
                plan: "Plano Anual",
                amount: "R$ 250",
                avatar: "MS",
                text: "Incrível! Fui sorteada e recebi R$ 250 no sorteio semanal. O pagamento caiu na minha conta em menos de 5 minutos. O sistema é transparente e o suporte é excelente. Super recomendo!",
                rating: 5,
              },
              {
                name: "João Pedro",
                city: "Rio de Janeiro, RJ",
                plan: "Plano Trimestral",
                amount: "R$ 100",
                avatar: "JP",
                text: "Já fui sorteado 3 vezes em apenas 2 meses! O melhor é que não preciso fazer nada, os cupons são gerados automaticamente. Vale muito a pena participar do clube.",
                rating: 5,
              },
              {
                name: "Ana Luiza",
                city: "Belo Horizonte, MG",
                plan: "Plano Mensal",
                amount: "R$ 25",
                avatar: "AL",
                text: "Comecei com o plano mensal só para testar e fui sorteada no primeiro mês! Agora vou migrar para o anual. É sério mesmo, não é pegadinha. Muito feliz!",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-[#10b981]/30 rounded-3xl p-8 hover:border-[#10b981]/60 transition-all hover:scale-105 shadow-xl"
              >
                {/* Avatar e Info */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#10b981] to-[#059669] rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-400">
                      {testimonial.city}
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#fbbf24] text-[#fbbf24]"
                    />
                  ))}
                </div>

                {/* Depoimento */}
                <p className="text-gray-300 mb-6 leading-relaxed italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-6 border-t border-[#10b981]/20">
                  <div className="text-sm text-gray-400">
                    {testimonial.plan}
                  </div>
                  <div className="text-right">
                    <div className="text-[#10b981] font-bold text-xl">
                      {testimonial.amount}
                    </div>
                    <div className="text-xs text-gray-400">Premiado</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6">
              <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Perguntas
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#10b981] to-[#fbbf24] bg-clip-text text-transparent">
                Frequentes
              </span>
            </h2>
            <p className="text-xl text-gray-400">
              Tire todas as suas dúvidas sobre o PIX CLUB PREMIUM
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-sm border border-[#10b981]/30 rounded-2xl overflow-hidden hover:border-[#10b981]/50 transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                >
                  <span className="font-bold text-white text-lg pr-4">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-6 h-6 text-[#10b981] flex-shrink-0 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="px-8 pb-6 text-gray-300 leading-relaxed border-t border-[#10b981]/20 pt-6">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contador Regressivo */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black/30 to-transparent">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-[#10b981]/20 via-[#059669]/20 to-[#047857]/20 border-2 border-[#10b981]/40 rounded-3xl p-12 sm:p-16 text-center relative overflow-hidden shadow-2xl">
            {/* Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#10b981]/10 via-[#fbbf24]/10 to-[#10b981]/10 animate-pulse pointer-events-none" />

            <div className="relative z-10">
              <Clock className="w-20 h-20 text-[#fbbf24] mx-auto mb-8 animate-pulse" />
              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-white">
                Próximo Sorteio em:
              </h3>
              <div className="flex justify-center gap-4 sm:gap-6 mb-10">
                <div className="bg-black/60 backdrop-blur-md rounded-2xl p-6 min-w-[100px] border border-[#10b981]/30 shadow-xl">
                  <div className="text-5xl sm:text-6xl font-black text-[#10b981]">
                    {String(timeLeft.hours).padStart(2, "0")}
                  </div>
                  <div className="text-sm text-gray-400 mt-2 font-semibold">
                    Horas
                  </div>
                </div>
                <div className="bg-black/60 backdrop-blur-md rounded-2xl p-6 min-w-[100px] border border-[#10b981]/30 shadow-xl">
                  <div className="text-5xl sm:text-6xl font-black text-[#10b981]">
                    {String(timeLeft.minutes).padStart(2, "0")}
                  </div>
                  <div className="text-sm text-gray-400 mt-2 font-semibold">
                    Minutos
                  </div>
                </div>
                <div className="bg-black/60 backdrop-blur-md rounded-2xl p-6 min-w-[100px] border border-[#10b981]/30 shadow-xl">
                  <div className="text-5xl sm:text-6xl font-black text-[#10b981]">
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </div>
                  <div className="text-sm text-gray-400 mt-2 font-semibold">
                    Segundos
                  </div>
                </div>
              </div>
              <Link
                href="/sorteio-gratis"
                className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-2xl font-bold text-xl hover:shadow-2xl hover:shadow-[#10b981]/50 transition-all transform hover:scale-105"
              >
                <Gift className="w-6 h-6" />
                Garantir Minha Participação Grátis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-black/50 to-black">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge de Urgência */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#fbbf24]/20 to-[#f59e0b]/20 border border-[#fbbf24]/40 rounded-full mb-8 animate-pulse">
            <Sparkles className="w-4 h-4 text-[#fbbf24]" />
            <span className="text-sm font-semibold text-[#fbbf24]">
              Vagas limitadas - Garanta a sua agora
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-8 leading-tight">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Pronto para começar a
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#10b981] via-[#059669] to-[#fbbf24] bg-clip-text text-transparent">
              participar dos sorteios?
            </span>
          </h2>

          <p className="text-xl sm:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
            Junte-se a mais de 10.000 membros que já estão concorrendo a prêmios todos os dias
          </p>

          <p className="text-lg text-[#fbbf24] mb-12 font-semibold">
            ⚡ Condição especial válida apenas hoje
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center mb-12">
            <Link
              href="/sorteio-gratis"
              className="px-10 py-5 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-2xl font-bold text-xl shadow-2xl shadow-[#10b981]/50 hover:shadow-[#10b981]/70 transition-all transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <Gift className="w-6 h-6" />
              Começar Agora Grátis
            </Link>
            <Link
              href="/planos"
              className="px-10 py-5 bg-white/10 backdrop-blur-sm border-2 border-[#10b981]/40 rounded-2xl font-bold text-xl hover:bg-white/20 hover:border-[#10b981]/60 transition-all flex items-center justify-center gap-3"
            >
              Ver Todos os Planos
              <ArrowRight className="w-6 h-6" />
            </Link>
          </div>

          {/* Garantias */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-gray-400">
              <Shield className="w-6 h-6 text-[#10b981]" />
              <span className="text-sm font-medium">
                Garantia de 7 dias
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-400">
              <Lock className="w-6 h-6 text-[#10b981]" />
              <span className="text-sm font-medium">Pagamento seguro</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-gray-400">
              <CheckCircle className="w-6 h-6 text-[#10b981]" />
              <span className="text-sm font-medium">Sem fidelidade</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Modal de Termos */}
      <TermsModal
        isOpen={isTermsModalOpen}
        onClose={handleTermsClose}
        onAccept={handleTermsAccept}
      />
    </div>
  );
}
