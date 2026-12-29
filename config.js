window.SITE = {
  nome: "Shopee IA Assistente",

  whatsapp: {
    numero: "5519920067683", // só dígitos, ex.: 5511999998888
    mensagem: "Olá, tenho uma dúvida sobre a extensão Shopee IA Assistente.",
  },

  contato: {
    email: "contato@metodoisp.tech" /* sem formulário nesta página: não é usado */,
    // Opcional: chave do Web3Forms (https://web3forms.com). Se vazio, usa FormSubmit.
    web3formsChave: "",
    assunto: "Novo contato pelo site Shopee IA Assistente",
    sucesso: "Recebemos seu contato. Respondemos pelo WhatsApp ainda hoje.",
    falha: "Não foi possível enviar agora. Chame a gente no WhatsApp.",
  },

  frames: {
    total: 160, // valor impresso pelo fatiar_frames.sh
    desktop: "assets/frames/desktop/f_{n}.webp",
    mobile: "assets/frames/mobile/f_{n}.webp",
  },
};
