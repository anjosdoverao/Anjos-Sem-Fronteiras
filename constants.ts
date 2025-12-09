export const CATEGORIES = [
  "AUTISTA INFANTIL PERDIDO",
  "AUTISTA JOVEM PERDIDO",
  "AUTISTA ADULTO PERDIDO",
  "CRIANÇA SEXO FEMININO PERDIDA",
  "CRIANÇA SEXO MASCULINO PERDIDA",
  "JOVEM PERDIDO(A)",
  "ADULTO PERDIDO(A)",
  "ANIMAL - CÃO/CACHORRO PERDIDO",
  "ANIMAL PERDIDO - GATO/FELINO",
  "ANIMAL PERDIDO - OUTROS",
  "PERTENCE PERDIDO - BOLSA/CARTEIRA/MALA/MOCHILA/SACOLA/PASTA",
  "PERTENCE PERDIDO - CHAVE/CHAVEIRO",
  "PERTENCE PERDIDO - DOCUMENTOS",
  "PERTENCE PERDIDO - ÓCULOS",
  "PERTENCE PERDIDO - ELETRÔNICO",
  "VESTUÁRIO PERDIDO - BLUSA/CAPA/CAMISA",
  "VESTUÁRIO PERDIDO - CALÇADO",
  "ENCONTREI QUEM OU O QUE PROCURAVA"
];

export const STATES = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", 
  "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"
];

export const COUNTRY_CODES = [
  { name: "Brasil", code: "55" },
  { name: "Estados Unidos", code: "1" },
  { name: "Portugal", code: "351" },
  { name: "Argentina", code: "54" },
  { name: "Paraguai", code: "595" },
  { name: "Uruguai", code: "598" }
];

export const ALPHABET = ["Não disponível", ...Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))];

export const AGES = ["Não disponível", ...Array.from({ length: 101 }, (_, i) => i.toString())];

export const SAFETY_PROTOCOLS = [
  "Não saia do local apontado na localização deste dispositivo até que algo ou alguém perdido sejam aproximados.",
  "Caso de demora no reencontro, deixe algo ou alguém perdido com uma autoridade devidamente identificada/uniformizada.",
  "Verifique o grau de afetividade entre pessoas perdidas e seus responsáveis, se houver dúvida ou desconfiança, chame a autoridade mais próxima.",
  "Em praias e locais com muitas pessoas, bata palmas e grite 'Criança ou pessoa perdida', mas fiquem parados perto de um posto de guarda-vidas.",
  "Nunca retire a criança ou pessoa do local onde foi localizada. Peça ajuda às autoridades.",
  "Demoras longas: acionar conselho tutelar (crianças), Assistência Social (adultos) ou prefeitura (animais).",
  "Pertences: Cuidado com aproveitadores. O dono verdadeiro dará detalhes.",
  "Dúvidas: anjosdoverao@gmail.com | @anjosdoverao"
];

export const USEFUL_PHONES = [
  { name: "Polícia", number: "190" },
  { name: "Bombeiros", number: "193" },
  { name: "Guarda Municipal", number: "153" },
  { name: "SAMU", number: "192" },
];