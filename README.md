# Kit Presentes de Fé

Página independente de upsell para complementar Bordados em Papel, com oferta de R$ 17,90.

## Publicar na Vercel

Importe este repositório. Framework: Other. Diretório raiz: raiz do projeto. Sem comando de build. Sem dependências para produção.

## Integração Wiapy

O SDK oficial está no head com defer. O inicializador roda no DOMContentLoaded, depois do SDK, no contêiner wiapy_upsell.

Destinos fornecidos pelo proprietário:

- Aceite: https://pay.wiapy.com/checkout/6b18bf19fb6a0fc44c6af876
- Recusa: https://wiapy.com/login

O link completo está configurado e a inicialização do widget está habilitada. O SDK gerencia o fluxo de upsell e o parâmetro wiapy_sell. A confirmação real depende da configuração da oferta na Wiapy; os testes locais não executam cobranças.

Se o link for removido ou o SDK não carregar, o aceite permanece desativado e a opção de recusa continua disponível.

## Verificar e visualizar

Execute npm test para conferir os arquivos e os cenários do widget. Execute npm run preview para visualizar em http://127.0.0.1:4174.

## Conteúdo completo

HTML e CSS, imagens WebP responsivas, fonte local com licença e configuração da Vercel. Os PDFs pagos não são publicados neste repositório.
