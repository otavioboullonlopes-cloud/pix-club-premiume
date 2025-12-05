import { NextRequest, NextResponse } from 'next/server';
import { MercadoPagoConfig, Preference } from 'mercadopago';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { planId, hasPremiumPlus, userEmail, userName, totalPrice, description } = body;

    // Validar credenciais
    const accessToken = process.env.MERCADOPAGO_ACCESS_TOKEN;
    if (!accessToken) {
      console.error('❌ MERCADOPAGO_ACCESS_TOKEN não configurado');
      return NextResponse.json(
        { success: false, error: 'Credenciais do Mercado Pago não configuradas' },
        { status: 500 }
      );
    }

    console.log('✅ Access Token encontrado:', accessToken.substring(0, 20) + '...');

    // Detectar URL base automaticamente
    const host = request.headers.get('host');
    const protocol = request.headers.get('x-forwarded-proto') || 'http';
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || `${protocol}://${host}`;

    console.log('🌐 Base URL:', baseUrl);
    console.log('📦 Dados recebidos:', { planId, hasPremiumPlus, userEmail, totalPrice });

    // Configurar cliente Mercado Pago
    const client = new MercadoPagoConfig({
      accessToken: accessToken,
    });

    const preference = new Preference(client);

    // Criar preferência de pagamento
    console.log('🔄 Criando preferência no Mercado Pago...');
    
    const preferenceData = await preference.create({
      body: {
        items: [
          {
            id: planId,
            title: description,
            description: description,
            quantity: 1,
            unit_price: totalPrice,
            currency_id: 'BRL',
          },
        ],
        payer: {
          email: userEmail,
          name: userName,
        },
        back_urls: {
          success: `${baseUrl}/checkout/success`,
          failure: `${baseUrl}/checkout/failure`,
          pending: `${baseUrl}/checkout/pending`,
        },
        auto_return: 'approved',
        payment_methods: {
          excluded_payment_types: [],
          installments: 1,
        },
        notification_url: `${baseUrl}/api/mercadopago/webhook`,
        statement_descriptor: 'PIX CLUB PREMIUM',
        external_reference: JSON.stringify({
          planId,
          hasPremiumPlus,
          userEmail,
          timestamp: Date.now(),
        }),
      },
    });

    console.log('✅ Preferência criada com sucesso:', preferenceData.id);

    return NextResponse.json({
      success: true,
      preferenceId: preferenceData.id,
      initPoint: preferenceData.init_point,
      sandboxInitPoint: preferenceData.sandbox_init_point,
    });
  } catch (error: any) {
    console.error('❌ Erro detalhado ao criar preferência:');
    console.error('Tipo:', error.constructor.name);
    console.error('Mensagem:', error.message);
    console.error('Stack:', error.stack);
    
    // Erros específicos do Mercado Pago
    if (error.cause) {
      console.error('Causa:', JSON.stringify(error.cause, null, 2));
    }
    if (error.response) {
      console.error('Resposta da API:', JSON.stringify(error.response, null, 2));
    }

    return NextResponse.json(
      { 
        success: false, 
        error: error.message || 'Erro ao criar preferência de pagamento',
        details: process.env.NODE_ENV === 'development' ? error.stack : undefined
      },
      { status: 500 }
    );
  }
}
