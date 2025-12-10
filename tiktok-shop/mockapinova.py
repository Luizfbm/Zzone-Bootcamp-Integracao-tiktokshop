import json
import random
import time
import uuid
from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# ==============================================================================
# CONFIGURAÇÃO E UTILITÁRIOS
# ==============================================================================
# Simula a estrutura de resposta padrão da API (Envelope)
def create_response(data, code=0, message="Success"):
    return {
        "code": code,
        "message": message,
        "request_id": str(uuid.uuid4()),
        "data": data
    }

def get_timestamp_future(days=3):
    return int((datetime.now() + timedelta(days=days)).timestamp())

def get_timestamp_past(days=1):
    return int((datetime.now() - timedelta(days=days)).timestamp())

# ==============================================================================
# ARQUITETURA DE DADOS: PRODUTOS (CATÁLOGO)
# ==============================================================================
@app.route('/api/products/details', methods=['GET'])
def get_product_details():
    """
    Simula a estrutura de produto com 'Two-Price Structure' e Compliance.
    Ref: Seção 2.2 e 2.4 do Relatório Técnico.
    """
    product_id = request.args.get('product_id', '1729384756')
    
    mock_product = {
        "product_id": product_id,
        "product_name": "Kit Maquiagem Viral TikTok - Edição Limitada",
        "product_status": "ACTIVATE",
        "description": "Produto cosmético conforme regulamentação...",
        # Dados de Rastreabilidade de Marketing (Ref: Seção 2.3)
        "external_url": "https://myshopify-store.com/products/kit-viral",
        "external_product_id": "SHOPIFY_998877",
        
        # Estrutura de SKUs com Preço Dual (Ref: Seção 2.2)
        "skus": [
            {
                "id": "SKU_1001",
                "seller_sku": "MAKEUP_KIT_RED",
                # Dois preços expostos explicitamente
                "price": {
                    "currency": "BRL",
                    "amount": "89.90", # Retail Price (Venda Real)
                },
                "list_price": {
                    "currency": "BRL",
                    "amount": "129.90" # MSRP (Preço "De")
                },
                "inventory": [{"warehouse_id": "WH_001", "quantity": 50}]
            }
        ],
        
        # Dados de Compliance (Ref: Seção 2.4)
        "compliance_info": {
            "manufacturer": {
                "name": "Beauty Factory Ltd",
                "address": "123 Industrial Park, Shenzhen"
            },
            "responsible_person_eu": { # Obrigatório para vendas na UE
                "name": "EU Rep Services GmbH",
                "email": "compliance@eureps.com"
            },
            "hazmat_labels": ["FLAMMABLE_LIQUID"] # Ref: Seção 2.4 (EUA Hazmat)
        }
    }
    return jsonify(create_response(mock_product))

# ==============================================================================
# ARQUITETURA DE DADOS: PEDIDOS (ORDER API)
# ==============================================================================
@app.route('/api/orders/detail', methods=['GET'])
def get_order_detail():
    """
    Simula o detalhamento granular do pedido, incluindo quem vendeu (Creator),
    SLA logístico e privacidade de dados.
    Gera histórico de 30-50 pedidos nos últimos 30 dias.
    Ref: Seção 3 e Seção 4.
    """
    order_id = request.args.get('order_ids', None)
    
    # AFILIADOS - Influenciadores externos que ganham comissão
    afiliados = [
        {"username": "@influenciadora_top", "id": "creator_video_maker_123"},
        {"username": "@vendedor_tiktok", "id": "creator_sales_pro_456"},
        {"username": "@beleza_viral", "id": "creator_beauty_789"}
    ]
    
    # NÃO-AFILIADOS - Creators da própria loja (não ganham comissão)
    creators_loja = [
        {"username": "@loja_oficial", "id": "shop_creator_001"},
        {"username": "@squad_vendas", "id": "shop_creator_002"},
        {"username": "@equipe_tiktok", "id": "shop_creator_003"}
    ]
    
    # Dados variados de clientes
    customers = [
        {"name": "Maria S.", "user_id": "user_88776655", "email": "m***@tiktok.com"},
        {"name": "João P.", "user_id": "user_99887766", "email": "j***@tiktok.com"},
        {"name": "Ana L.", "user_id": "user_11223344", "email": "a***@tiktok.com"}
    ]
    
    # Tipos de tráfego
    traffic_types = ["SHORT_VIDEO", "LIVESTREAM", "SHOWCASE"]
    
    # Valores possíveis de pedidos
    order_values = ["79.90", "89.90", "99.90", "109.90", "119.90", "129.90"]
    
    # Se foi solicitado um pedido específico, retorna apenas ele
    if order_id:
        is_affiliate = random.choice([True, False])
        if is_affiliate:
            influencer = random.choice(afiliados)
        else:
            influencer = random.choice(creators_loja)
        
        customer = random.choice(customers)
        traffic_type = random.choice(traffic_types)
        total_amount = random.choice(order_values)
        
        mock_order = {
            "order_id": order_id,
            "order_status": "AWAITING_SHIPMENT",
            "create_time": get_timestamp_past(1),
            "update_time": int(time.time()),
            
            "fulfillment_sla": {
                "delivery_due_time": get_timestamp_future(2),
                "must_ship_before": get_timestamp_future(1)
            },

            "buyer_info": {
                "buyer_user_id": customer["user_id"],
                "buyer_email": customer["email"],
                "buyer_name": customer["name"]
            },

            "recipient_address": {
                "full_name": customer["name"],
                "phone_number": "+55 11 99999-****",
                "region_code": "BR",
                "state": "SP",
                "city": "São Paulo",
                "address_detail": "Av. Paulista, 1000",
                "delivery_instruction": {
                    "drop_off_location": "PORTARIA", 
                    "message": "Deixar com o porteiro João"
                }
            },

            "line_items": [
                {
                    "sku_id": "SKU_1001",
                    "product_name": "Kit Maquiagem Viral",
                    "quantity": 1,
                    "sale_price": total_amount,
                    
                    "traffic_source": {
                        "source_type": traffic_type,
                        "campaign_id": "CAMPAIGN_2024_SUMMER",
                        "author_id": influencer["id"], 
                        "author_username": influencer["username"],
                        "item_id": f"video_{random.randint(1000000000, 9999999999)}", 
                        "is_affiliate_order": is_affiliate
                    }
                }
            ],

            "payment_info": {
                "currency": "BRL",
                "total_amount": str(float(total_amount) + 10.00),
                "sub_total": total_amount,
                "shipping_fee": "10.00",
                "shipping_provider_id": "CORREIOS_SEDEX",
                "taxes": "5.00"
            },
            
            "split_order_info": {
                "must_split": False,
                "packages": []
            }
        }
        return jsonify(create_response({"order_list": [mock_order]}))
    
    # Caso contrário, gera histórico de 30-50 pedidos
    num_orders = random.randint(30, 50)
    order_list = []
    
    for i in range(num_orders):
        # Distribui pedidos nos últimos 30 dias
        days_ago = random.randint(0, 30)
        
        # Decide se é afiliado (60% chance de afiliado para ter mais dados dos creators)
        is_affiliate = random.random() < 0.6
        
        if is_affiliate:
            influencer = random.choice(afiliados)
        else:
            influencer = random.choice(creators_loja)
        
        customer = random.choice(customers)
        traffic_type = random.choice(traffic_types)
        total_amount = random.choice(order_values)
        
        order = {
            "order_id": f"ORD_{int(time.time())}_{i}",
            "order_status": random.choice(["AWAITING_SHIPMENT", "SHIPPED", "DELIVERED"]),
            "create_time": int((datetime.now() - timedelta(days=days_ago)).timestamp()),
            "update_time": int(time.time()),
            
            "fulfillment_sla": {
                "delivery_due_time": get_timestamp_future(2),
                "must_ship_before": get_timestamp_future(1)
            },

            "buyer_info": {
                "buyer_user_id": customer["user_id"],
                "buyer_email": customer["email"],
                "buyer_name": customer["name"]
            },

            "recipient_address": {
                "full_name": customer["name"],
                "phone_number": "+55 11 99999-****",
                "region_code": "BR",
                "state": "SP",
                "city": "São Paulo",
                "address_detail": "Av. Paulista, 1000",
                "delivery_instruction": {
                    "drop_off_location": "PORTARIA", 
                    "message": "Deixar com o porteiro"
                }
            },

            "line_items": [
                {
                    "sku_id": "SKU_1001",
                    "product_name": "Kit Maquiagem Viral",
                    "quantity": random.randint(1, 3),
                    "sale_price": total_amount,
                    
                    "traffic_source": {
                        "source_type": traffic_type,
                        "campaign_id": "CAMPAIGN_2024_SUMMER",
                        "author_id": influencer["id"], 
                        "author_username": influencer["username"],
                        "item_id": f"video_{random.randint(1000000000, 9999999999)}", 
                        "is_affiliate_order": is_affiliate
                    }
                }
            ],

            "payment_info": {
                "currency": "BRL",
                "total_amount": str(float(total_amount) + 10.00),
                "sub_total": total_amount,
                "shipping_fee": "10.00",
                "shipping_provider_id": "CORREIOS_SEDEX",
                "taxes": "5.00"
            },
            
            "split_order_info": {
                "must_split": False,
                "packages": []
            }
        }
        
        order_list.append(order)
    
    return jsonify(create_response({"order_list": order_list}))

# ==============================================================================
# ARQUITETURA DE DADOS: FINANÇAS E SETTLEMENTS
# ==============================================================================
@app.route('/api/finance/settlements', methods=['GET'])
def get_settlements():
    """
    Simula o relatório financeiro para conciliação bancária.
    Ref: Seção 5.1 e 5.2.
    """
    mock_settlement = {
        "settlement_id": "SETT_20250115_BR",
        "settlement_time": int(time.time()),
        "currency": "BRL",
        
        # Decomposição Granular da Receita
        "settlement_info": {
            "revenue_amount": "89.90", # Valor bruto do produto
            "user_paid_shipping_fee": "10.00", # Frete pago pelo usuário
            
            # Taxas e Deduções (Ref: Seção 5.2)
            "platform_commission": "-4.50", # % do TikTok
            "payment_fee": "-0.89", # Taxa de processamento
            "affiliate_commission": "-8.99", # Pago ao Criador do vídeo
            "tax_withheld": "-2.00", # Retenção na fonte
            
            # Componentes Suplementares (Taxas locais/governamentais)
            "supplementary_components": [
                {
                    "component_type": "RETAIL_DELIVERY_FEE",
                    "amount": "-0.27",
                    "description": "Taxa governamental de entrega"
                }
            ],
            
            # O que realmente cai na conta do vendedor
            "settlement_amount": "83.25" 
        },
        "related_order_id": "576465738291"
    }
    
    return jsonify(create_response({"settlement_list": [mock_settlement]}))

# ==============================================================================
# ARQUITETURA DE EVENTOS: WEBHOOK SIMULATOR
# ==============================================================================
@app.route('/webhook/simulate', methods=['POST'])
def simulate_webhook():
    """
    Gera um payload de exemplo de Webhook para testar receptores.
    Ref: Seção 7.1
    """
    event_type = request.args.get('type', 'ORDER_STATUS_UPDATE')
    
    # Payload leve de notificação (Push)
    payload = {
        "type": event_type,
        "shop_id": "SHOP_BR_12345",
        "timestamp": int(time.time()),
        "data": {
            "order_id": "576465738291",
            "update_time": int(time.time()),
            # Apenas o estado mudou, o integrador deve buscar os detalhes na API
            "order_status": "AWAITING_SHIPMENT" 
        }
    }
    # Na vida real, isso teria um header 'Tiktok-Signature' (HMAC-SHA256)
    return jsonify(payload)

if __name__ == '__main__':
    print("Iniciando Mock Server da TikTok Shop API...")
    print("Endpoints disponíveis:")
    print(" - GET /api/products/details")
    print(" - GET /api/orders/detail")
    print(" - GET /api/finance/settlements")
    app.run(debug=True, port=5001)