export const produtos = {
  shoes: [
    {
      id: "s1",
      name: "Nike Air Force 1 '07",
      desc: "Ícone de conforto e estilo atemporal para o dia a dia.",
      price: 499.90,
      img: "https://images.unsplash.com/photo-1608379743498-3c98884a1a99?w=400&h=400&fit=crop"
    },
    {
      id: "s2",
      name: "Adidas Ultraboost 22",
      desc: "Conforto máximo com energia de alta performance.",
      price: 799.90,
      img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop"
    },

   
  ],

  games: [
    {
      id: "g1",
      name: "Marvel's Spider-Man 2",
      desc: "Junte-se ao Peter Parker em uma aventura inédita.",
      price: 349.90,
      img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop"
    },

   
  ],

  pcs: [
    {
      id: "p1",
      name: "RGB Gaming PC",
      desc: "PC potente para a experiência gamer definitiva.",
      price: 6999.90,
      img: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=400&h=400&fit=crop"
    },

    
  ]
}

export const categoria = {
  shoes: {
    title: "Tênis",
    subtitle: "Estilo e conforto com a nossa coleção mais recente de tênis."
  },

  games: {
    title: "Video Games",
    subtitle: "Os jogos mais aguardados para todas as plataformas."
  },

  pcs: {
    title: "PCs",
    subtitle: "Computadores e notebooks para todo tipo de necessidade."
  }
}

export function formatBRL(v) {
  return v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
}
