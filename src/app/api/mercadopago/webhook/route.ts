import { NextRequest, NextResponse } from 'next/server';
import { MercadoPagoConfig, Payment } from 'mercadopago';

const client = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN || '',
});

const payment = new Payment(client);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    console.log('Webhook recebido:', body);

    // Verificar tipo de notificação
    if (body.type === 'payment') {
      const paymentId = body.data.id;
      
      // Buscar informações completas do pagamento
      const paymentInfo = await payment.get({ id: paymentId });
      
      console.log('Informações do pagamento:', paymentInfo);

      // Processar de acordo com o status
      switch (paymentInfo.status) {
        case 'approved':
          // Pagamento aprovado - liberar acesso
          await handleApprovedPayment(paymentInfo);
          break;
        
        case 'pending':
          // Pagamento pendente - aguardar confirmação
          await handlePendingPayment(paymentInfo);
          break;
        
        case 'rejected':
          // Pagamento rejeitado - notificar usuário
          await handleRejectedPayment(paymentInfo);
          break;
        
        case 'cancelled':
          // Pagamento cancelado - bloquear acesso
          await handleCancelledPayment(paymentInfo);
          break;
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Erro no webhook:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao processar webhook' },
      { status: 500 }
    );
  }
}

async function handleApprovedPayment(paymentInfo: any) {
  console.log('✅ Pagamento aprovado:', paymentInfo.id);
  
  // Extrair informações do external_reference
  const externalRef = JSON.parse(paymentInfo.external_reference || '{}');
  const { planId, hasPremiumPlus, userEmail } = externalRef;

  // AQUI: Implementar lógica para:
  // 1. Criar/atualizar usuário no banco de dados
  // 2. Ativar assinatura
  // 3. Liberar acesso ao painel
  // 4. Enviar email de confirmação
  
  console.log('Ativando assinatura para:', {
    email: userEmail,
    plano: planId,
    premiumPlus: hasPremiumPlus,
  });
}

async function handlePendingPayment(paymentInfo: any) {
  console.log('⏳ Pagamento pendente:', paymentInfo.id);
  
  // AQUI: Implementar lógica para:
  // 1. Notificar usuário sobre pagamento pendente
  // 2. Aguardar confirmação
}

async function handleRejectedPayment(paymentInfo: any) {
  console.log('❌ Pagamento rejeitado:', paymentInfo.id);
  
  // AQUI: Implementar lógica para:
  // 1. Notificar usuário sobre rejeição
  // 2. Sugerir nova tentativa
}

async function handleCancelledPayment(paymentInfo: any) {
  console.log('🚫 Pagamento cancelado:', paymentInfo.id);
  
  // AQUI: Implementar lógica para:
  // 1. Bloquear acesso do usuário
  // 2. Desativar assinatura
  // 3. Notificar usuário
}
