import requests
import time
import random
import json
from datetime import datetime

# Configurações para a NOVA API (Flask)
API_URL = "http://localhost:5001"
INTERVALO_SEGUNDOS = 5

def consultar_pedidos():
    """Simula consulta de detalhes do pedido (GET)"""
    endpoint = f"{API_URL}/api/orders/detail"
    pedido_id = "576465738291" # ID fixo para teste da mock api
    
    try:
        response = requests.get(endpoint, params={"order_ids": pedido_id})
        if response.status_code == 200:
            dados = response.json()
            if dados['code'] == 0:
                pedidos = dados['data']['order_list']
                if pedidos:
                    pedido = pedidos[0]
                    # Extrai informações do influenciador
                    influenciador = "N/A"
                    tipo_origem = "N/A"
                    is_affiliate = False
                    if pedido.get('line_items') and len(pedido['line_items']) > 0:
                        traffic_source = pedido['line_items'][0].get('traffic_source', {})
                        influenciador = traffic_source.get('author_username', 'N/A')
                        is_affiliate = traffic_source.get('is_affiliate_order', False)
                        
                        # Traduz o tipo de origem para português
                        source_type = traffic_source.get('source_type', 'N/A')
                        traducoes = {
                            'SHORT_VIDEO': 'Vídeo Curto',
                            'LIVESTREAM': 'Live',
                            'SHOWCASE': 'Vitrine'
                        }
                        tipo_origem = traducoes.get(source_type, source_type)
                    
                    # Indicador de afiliado
                    afiliado_tag = "🤝 Afiliado" if is_affiliate else "Direto"
                    
                    print(f"[{datetime.now().strftime('%H:%M:%S')}] 📦 Pedido Encontrado: {pedido['order_id']}")
                    print(f"   ↳ Status: {pedido['order_status']} | Cliente: {pedido['buyer_info']['buyer_name']}")
                    print(f"   ↳ Vendido por: {influenciador} via {tipo_origem} ({afiliado_tag})")
                    return True
            else:
                print(f"❌ Erro na API: {dados['message']}")
        else:
            print(f"❌ Erro HTTP: {response.status_code}")
    except Exception as e:
        print(f"⚠️ Falha na conexão com API (Pedidos): {e}")
    return False

def consultar_financeiro():
    """Simula consulta de settlements (GET)"""
    endpoint = f"{API_URL}/api/finance/settlements"
    
    try:
        response = requests.get(endpoint)
        if response.status_code == 200:
            dados = response.json()
            if dados['code'] == 0:
                settlement = dados['data']['settlement_list'][0]
                print(f"[{datetime.now().strftime('%H:%M:%S')}] 💰 Settlement Verificado: {settlement['settlement_id']}")
                print(f"   ↳ Valor Líquido: {settlement['currency']} {settlement['settlement_info']['settlement_amount']}")
    except Exception as e:
        print(f"⚠️ Falha na conexão com API (Financeiro): {e}")

def simular_webhook():
    """Simula o disparo de um webhook (POST)"""
    endpoint = f"{API_URL}/webhook/simulate"
    
    try:
        response = requests.post(endpoint, params={"type": "ORDER_STATUS_UPDATE"})
        if response.status_code == 200:
            print(f"[{datetime.now().strftime('%H:%M:%S')}] 🔔 Webhook Disparado com Sucesso!")
    except Exception as e:
        print(f"⚠️ Falha ao disparar webhook: {e}")

# Loop Principal
if __name__ == "__main__":
    print("--- INICIANDO ROBÔ DE INTEGRAÇÃO (NOVA API) ---")
    
    while True:
        # 1. Consulta Pedidos
        consultar_pedidos()
        
        # 2. Consulta Financeiro (aleatório para não floodar)
        if random.random() > 0.7:
            consultar_financeiro()
            
        # 3. Simula Webhook (aleatório)
        if random.random() > 0.8:
            simular_webhook()
        
        print(f"--- Aguardando {INTERVALO_SEGUNDOS} segundos ---\n")
        time.sleep(INTERVALO_SEGUNDOS)