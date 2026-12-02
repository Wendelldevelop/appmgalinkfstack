# App do Cliente Megalink · protótipo

Protótipo navegável do novo app do cliente da Megalink (internet fibra em Jundiaí e região).
Não é o app oficial: os dados são simulados.

## Como abrir
- **Vercel ou v0:** é um projeto Next.js. A página inicial abre o protótipo em tela cheia.
- **Local:** `npm install` e `npm run dev`, depois abra http://localhost:3000.
- **Sem instalar nada:** abra `public/prototipo.html` direto no Chrome ou no Edge.
- **Celular:** o app ocupa a tela inteira e o botão **☰ Demo** abre os controles.

## O que tem
- **Apresentação guiada** em 11 passos (painel da esquerda, botão “Começar”).
- **Simular situação do cliente:** em dia, bloqueado, sem internet, falha no bairro, 1º acesso, plano alterado.
- **Equipamento do cliente:** roteador com Wi-Fi e telefone, Mini ONU X11 (sem Wi-Fi), cliente fora de casa.
- **Painel interno da Megalink:** aviso de falha, notificações, aceites e pedidos de contato.
- **Teste com clientes:** 5 tarefas e botão para reiniciar o app.

## Regras do produto
- Aceite de contrato obrigatório no 1º acesso e em toda alteração de plano.
- O cliente não abre chamado, não muda visita e não muda vencimento: usa “Preciso de contato” e a equipe decide.
- PIX vem do sistema MK (QR e copia e cola).
- Troca de nome e senha do Wi-Fi com o celular no Wi-Fi de casa (precisa de teste no roteador da Megalink).

## Documentos
- `docs/app-megalink-por-que-vale.pdf` e `docs/apresentacao-por-que-vale.html`: por que o novo app, o que muda e como ajuda.
- `docs/prompt-v0.md`: instruções para recriar o app em Next.js no v0.
