# Kit Presentes de Fé

Página independente de upsell para complementar Bordados em Papel, com oferta de R$ 17,90.

## Publicar na Vercel

Importe este repositório. Framework: Other. Diretório raiz: raiz do projeto. Sem comando de build. Sem dependências para produção.

## Integração Wiapy

O SDK oficial está no head com defer; o inicializador roda no DOMContentLoaded, depois do SDK. O bloco de aceite e recusa usa o contêiner wiapy_upsell.

Destinos fornecidos pelo proprietário, preservados:

- Aceite: https://pay.wiapy.com/checkout/undefined
- Recusa: https://wiapy.com/login

O identificador da oferta veio como undefined. Por isso, o aceite fica desativado até substituir somente config.linkUrl pelo endereço correto gerado pela Wiapy. Não inventar um identificador e não reutilizar o checkout do produto principal.

Com um link válido, o SDK assume o botão e seu fluxo de upsell, incluindo o parâmetro wiapy_sell. Se o SDK não carregar, o aceite permanece desativado e a opção de recusa continua disponível.

## Verificar e visualizar

Execute npm test para conferir os arquivos, as dependências e os cenários do widget. Execute npm run preview para visualizar em http://127.0.0.1:4174.

## Conteúdo completo

HTML e CSS, imagens WebP responsivas, fonte local com licença e configuração da Vercel. Os PDFs pagos não são publicados neste repositório.
