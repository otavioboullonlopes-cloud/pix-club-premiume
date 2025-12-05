// Configuração do Mercado Pago
import { MercadoPagoConfig, Payment, PreApproval } from 'mercadopago';

// Inicializar cliente do Mercado Pago
const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN || '',
  options: {
    timeout: 5000,
  }
});

export const paymentClient = new Payment(client);
export const preApprovalClient = new PreApproval(client);

// Definição dos planos
export const PLANS = {
  mensal: {
    id: 'mensal',
    name: 'Plano Mensal',
    price: 14.90,
    frequency: 1,
    frequency_type: 'months' as const,
    cuponsPerDay: 1,
    description: '1 cupom por dia - Acesso total aos sorteios',
  },
  trimestral: {
    id: 'trimestral',
    name: 'Plano Trimestral',
    price: 79.00,
    frequency: 3,
    frequency_type: 'months' as const,
    cuponsPerDay: 4,
    description: '4 cupons por dia - Melhor custo-benefício',
  },
  anual: {
    id: 'anual',
    name: 'Plano Anual',
    price: 149.00,
    frequency: 12,
    frequency_type: 'months' as const,
    cuponsPerDay: 6,
    description: '6 cupons por dia - Máximo de cupons',
  },
  premiumplus: {
    id: 'premiumplus',
    name: 'Premium+',
    price: 9.90,
    frequency: 1,
    frequency_type: 'months' as const,
    description: 'Upgrade Premium+ - Dobro de chances',
  },
};

export type PlanId = keyof typeof PLANS;

// Função para criar preferência de pagamento (assinatura)
export async function createSubscriptionPreference(
  planId: PlanId,
  hasPremiumPlus: boolean,
  userEmail: string,
  userName: string
) {
  const plan = PLANS[planId];
  let totalPrice = plan.price;
  let description = plan.description;

  // Adicionar Premium+ se selecionado
  if (hasPremiumPlus && planId !== 'premiumplus') {
    totalPrice += PLANS.premiumplus.price;
    description += ' + Premium+';
  }

  try {
    const response = await fetch('/api/mercadopago/create-subscription', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        planId,
        hasPremiumPlus,
        userEmail,
        userName,
        totalPrice,
        description,
      }),
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao criar preferência:', error);
    throw error;
  }
}

// Função para verificar status do pagamento
export async function checkPaymentStatus(paymentId: string) {
  try {
    const response = await fetch(`/api/mercadopago/check-payment?paymentId=${paymentId}`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao verificar pagamento:', error);
    throw error;
  }
}
