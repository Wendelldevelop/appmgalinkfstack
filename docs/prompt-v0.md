Anexei o arquivo prototipo.html. Ele é o protótipo navegável do novo app do cliente da Megalink (provedor de internet fibra em Jundiaí e região).

Recrie esse app em Next.js + Tailwind, como um app mobile-first (tela de celular), mantendo:

- A identidade visual: azul-marinho #1E3661, azul-escuro #0A1B38, azul-claro #00ACD8, amarelo #E4A700, fonte Roboto, botões em pílula com texto em maiúsculas. O logo está embutido no arquivo (imagens em base64).
- Todas as telas e fluxos do protótipo:
  1. Login com usuário e senha, "Esqueci a senha", "Pagar fatura" sem login (só CPF), "Quero contratar".
  2. Aceite de contrato obrigatório no 1º acesso e em toda alteração de plano (resumo simples, documento completo, quadro "o que muda", "Li e concordo").
  3. Convite para entrar com digital ou rosto e para ativar notificações.
  4. Tela inicial que muda com a situação do cliente (em dia, bloqueado, sem internet, falha no bairro), com status da conexão, fatura com PIX, busca "O que você precisa?", seletor de endereço e atalhos.
  5. Faturas: PIX do sistema MK com QR Code e copia e cola, beneficiário e CNPJ, "Entenda o valor", "Já paguei", histórico e nota fiscal. O cliente NÃO pode mudar o vencimento.
  6. Desbloqueio de confiança.
  7. Testar conexão (diagnóstico em etapas) e teste de velocidade com explicação.
  8. Wi-Fi: trocar nome e senha com o celular no Wi-Fi de casa, aparelhos conectados, "Esqueci a senha" (WPS ou cabo). Para a Mini ONU X11 (sem Wi-Fi), passo a passo e oferta do Ultra Wi-Fi.
  9. Suporte: "Preciso de contato" (setor, descrição, foto opcional, canal e melhor horário). O cliente NÃO abre chamado nem muda visita sozinho. "Meus atendimentos" só para consulta (protocolo, status, data da visita). Opção "Prefiro chamar no WhatsApp" por setor.
  10. Conta: plano, upgrade com novo aceite, contrato, notificações, digital, letras maiores, Meus dados (LGPD), sobre a Megalink e contatos, cancelamento com retenção.
- Os dados podem continuar simulados (mock), em um arquivo separado, para depois ligar à API do sistema MK.

Contatos reais da Megalink: WhatsApp (11) 4606-8989, site megalinkcorp.com.br, Instagram @megalink.online.
