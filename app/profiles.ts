export type Profile = {
  id: string;
  name: string;
  age: number;
  photos: [string, string, string]; // 3photo seeds
  bio: string;
  location?: string;
};

// The canonical (Day 1) version of the 7 profiles. The player must memorize these.
export const CANONICAL_PROFILES: Profile[] = [
  {
  id: "p1",
  name: "Marina",
  age: 19,
  photos: [
    "/profiles/mulher3.png",
    "/profiles/mulher2.png",
    "/profiles/mulher1.png",
  ],
  bio: "estudante de Biologia, amante da natureza e do mundo, sempre em busca de descorbertas e novas aventuras...",
  location: "São Paulo, SP"
},
  {
    id: "p2",
    name: "Felipe",
    age: 25,
    photos: [
        "/profiles/homem1.png",
        "/profiles/homem2.png",
        "/profiles/homem3.png",
    ],
    bio: "Dev.software, eu ja tomei 6 litros de café, introvertido nao muito sociavel,mas pode me chama ai... 👨‍💻😅.",
    location: "Rio de Janeiro, RJ"
  },
  {
    id: "p3",
    name: "Maria luiza",
    age: 20,
    photos: [
        "/profiles/meg3.png",
        "/profiles/meg2.png",
        "/profiles/meg.png",
    ],
    bio: "Uma pessoa que tem amor propio e sou feliz do jeito que sou, estudante de teatro, e stremer na roxinha nas horas vagas...",
    location: "Floripa, SC"
  },
  {
    id: "p4",
    name: "Camila",
    age: 21,
    photos: [
        "/profiles/camila1.png",
        "/profiles/camila2.png",
        "/profiles/camila3.png",
    ],
    bio: "Médica veterinária. Tenho 3 gatos e zero paciência para mentiras.gosto de um bom vinho e de um bom papo sobre filmes de terror.",
    location: "Brasília, DF"
  },
   {
    id: "p5",
    name: "Lucas",
    age: 29,
    photos: [
        "/profiles/lucas.png",
        "/profiles/lucas2.png",
        "/profiles/lucas3.png",
    ],
    bio: "Guitarrista nas horas vagas, programador no resto. Toco em bandas de rock indie.",
    location: "Brasília, DF"
  },
  {
    id: "p6",
    name: "Marlon",
    age: 25,
    photos: [
        "/profiles/marlon1.png",
        "/profiles/marlon2.png",
        "/profiles/marlon3.png",
    ],
    bio: "Tatuador há 10 anos.Gosto de academia e fisiculturismo. Procuro conversa boa prefiro conversar pessoalmente em um lugar qualquer.",
    location: "Curitiba, PR"
  },
   {
    id: "p7",
    name: "Vanessa",
    age: 27,
    photos: [
        "/profiles/vanessa.png",
        "/profiles/vanessa2.png",
        "/profiles/vanessa3.png",
    ],
    bio: "Professora de estetica.Alguem cuja a personalidade intensa a viver com amor. Amo SOAD. gosto de jogar video game",
    location: "Colinas, TO"
  },
   {
    id: "p8",
    name: "Beatriz",
    age: 45,
    photos: [
        "/profiles/beatriz1.png",
        "/profiles/beatriz2.png",
        "/profiles/beatriz3.png",
    ],
    bio: "Estudante de cinema. Apaixonada por livros de ficção científica, um bom filme e por noites longas.",
    location: "Recife, PE"
  },
];
export const FINAL_PROFILE: Profile[] = [
   {
  id: "p10",
    name: "Felipe lima",
    age: 20,
    photos: [
        "/profiles/banana.png",
        "/profiles/yo.png",
        "/profiles/bananaa.png",
    ],
    bio: "Gamer developer, criador do jogo Tindeath novas respostas e novas perguntas em breve estará disponivel, obrigado por jogar ksk ❤ ",
    location: "Minas Gerais, MG",
  }
]
export const FINAL_DAY_PROFILES: Profile[] = [
 {
  id: "f1",
  name: "ANOMALIA-087-FOUND |ERRO_USER",
  age: 10,
  photos: [
    "/anomalies/mulher3.png",
    "/anomalies/floresta.png",
    "/anomalies/metro.png",
  ],
  bio: "ANOMALIA-087 Estudante de Biologia, amante da natureza e do mundo, sempre em busca de novas aventuras. Principalmente à noite ela volta pra mim.",
  location: "saia daqui..."
},
  {
    id: "f2",
    name: "Felipe|ERROR DOn't LOOCK(anomalie)",
    age: 10,
    photos: [
      "/anomalies/felipe2.png",
      "/anomalies/restaurante.png",
      "/anomalies/moto.png",
    ],
    bio: " Anomalie-450 Dev.software, eu ja tomei 6 litros de café, introvertido nao muito sociavel, mas pode me chamar ai. Voce nem olhou nada ta tudo bem",
    location: "Nao olhe..."
  },  
   {
    id: "f3",
    name: "Maria luiza|ERRO_USER Help(anomalie)",
    age: 10,
   photos: [
      "/anomalies/meg2.png",
      "/anomalies/baile.png",
      "/anomalies/bruxa.png"
    ],
    bio: " Anomalie-250 ele te encontrou e o seu jogo nunca tera um fim e agora voce faz parte dele... pode me ajudar?",
    location: "me tire daqui..."
  }, 
  {
   id: "f4",
    name: "Camila|ERRO_USER FOUND(anomalie)",
    age: 10,
    photos: [
      "/anomalies/camila2.png",
      "/anomalies/camilaa.png",
      "/anomalies/cavalo.png"
    ],
    bio: "Anomalie-333 Médica veterinária. Tenho 3 gatos e zero paciência para mentiras. Gosto de um bom vinho e filmes de terror.Ele ficava olhando para a porta a noite toda",
    location: "ele me encontrou..."
  },     
     {
    id: "f5",
    name: "USER.FOUND(anomalie) |ERRO_USER HOST",
    age: 10,
    photos: [
      "/profiles/lucas.png",
      "/anomalies/lucas4.png",
      "/monstro.png"
    ],
    bio: " Anomalie-0 HOST - Guitarrista nas horas vagas, Sinto que ja nos falamos antes,Toco em bandas de rock indie.",
    location: "voce me encontrou..."
  },
  
   {
    id: "f6",
    name: "ANOMALIA-087-FOUND |ERRO_USER",
    age: 10,
    photos: [
      "/anomalies/marlon1.png",
      "/anomalies/academia.png",
      "/anomalies/tatuagem.png"
    ],
    bio: "ANOMALIA-087Ocupação:ERR_LOG_anomalie Médica.Entidades associadas: 2 pessoas.Comportamento: Hostil a mentiras.Aviso: Não encare seus olhos por mais de 10 segundos.",
    location:"encontre a verdade"
  }, 
    {
    id: "f7",
    name: "Vanessa-|ERRO_USER DETECTED(anomalie)",
    age: 10,
    photos: [
      "/anomalies/vamp.png",
      "/anomalies/vanessa2.png",
      "/anomalies/praia.png"
    ],
    bio: "Professora de estetica. cuja personalidade Ai professora que materia dificil😅. Amo SOAD. gosto de video games.Oi nao me olhe assim.",
    location:"eu não sou real..."
  },  
   {
    id: "f8",
    name: "ANOMALIA-087-FOUND |ERRO_USER",
    age: 10,
    photos: [
      "/anomalies/beatriz.png",
      "/anomalies/bia-1.png",
      "/anomalies/beatriz1.png"
    ],
    bio: "ANOMALIA-087Ocupação:ERR_LOG_anomalie Médica.Entidades associadas: 2 pessoas.Comportamento: Hostil a mentiras.Aviso: Se voce encontrar ele sinta se em casa.",
    location:"encontre a verdade"
  },  
];

export const ANOMALY_AGE = [
  60,22,27,41,32,100
]

export const PROFILE_BIO_ANOMALIES: Record<string, string[]> = {
  p1: [
    "Estudante de Biologia, amante da natureza e do mundo, sempre em busca de novas aventuras. Principalmente à noite.",
    "Estudante de Biologia. Sempre em busca de novas aventuras. A próxima começa quando você apagar a luz."
  ],

  p2: [
   "Dev.software, eu ja tomei 6 litros de café, introvertido nao muito sociavel, mas pode me chamar ai... 👨‍💻😅 Ultimo acesso: agora.",
   "Dev.software, eu ja tomei 6 litros de café, introvertido nao muito sociavel, mas pode me chamar ai Você deixou sua câmera ligada... 👨‍💻😅."
  ],

  p3: [
   "Alguem cuja mente conturbada precisa de uma ancora pra ficar em pe, atriz, e stremer na roxinha nas horas vagas..."
  ],
   p4: [
    "Médica veterinária. Tenho 3 gatos e zero paciência para mentiras. Gosto de um bom vinho e filmes de terror.Ele ficava olhando para a porta a noite toda",
  ],
   p5: [
     "Guitarrista nas horas vagas, Sinto que ja nos falamos antes,Toco em bandas de rock indie.",
    "Guitarrista nas horas vagas, programador no resto. Toco em bandas de rock indie,Alguém continua cantando quando o palco fica vazio.",
   
  ],
   p6: [
    "Tatuador há 10 anos.Gosto de academia e  de correr. Procuro conversa boa prefiro conversar pessoalmente em um lugar qualquer a noite."
  ],
    p7: [
    "Professora de estetica. cuja personalidade Ai professora que materia dificil😅. Amo SOAD. gosto de video games.",
  ],
   p8: [
    "Estudante de Matematica. Apaixonada por livros de algoritimos, um bom filme e por noites longas.",
  ],
  
};
export const PROFILE_NAME_ANOMALIES: Record<string,string[]> = {
  p1: [
    "Marisa"
  ],
  p2: [
    "Lipeee"
  ],
  p3: [
    "MegLuuh"
  ],
  p4: [
     "Carolina"
  ],
  p5: [
    "Lucks"
  ],
  p6: [
    "Lucas"
  ],
  p7 : [
    "Vanessinhaww"
  ],
  p8: [
    "Bianca"
  ],
}
export const PROFILE_LOCATION_ANOMALIES: Record<string,string[]> = {
  p1: [
    "Perto de voce 😈,0 KM"
  ],
  p2: [
    "xique xique, bahia"
  ],
  p3: [
    "Nova York, USA"
  ],
  p4: [
    "?,?,?"
  ],
  p5: [
    "Colinas,Tocantins"
  ],
  p6: [
    "Santa catarina, SC"
  ],
  p7: [
    "Minas Gerais, MG"
  ],
  p8: [
    "parana,PR"
  ]
};
type PhotoSlot = 0 | 1 | 2;


export const PROFILE_ANOMALIES: Record<
  string,
  Partial<Record<PhotoSlot, string[]>>
> = {
   p1: {
    0: [
      "/anomalies/marina2.png",
    ],
    1:[
      "/anomalies/painelmetro.png"
    ],
    2: [
      "/anomalies/marina.png",
      "/anomalies/marina3.png"
    ],
  },
     p2: {
      0:[
        "/anomalies/felipemoto.png"
      ],
    1:[
      "/anomalies/felipe3.png",
    ],
    2: [
      "/anomalies/felipe1.png",
    ],
  },
   p3: {
    0: [
      "/anomalies/bracelete.png",
    ],
       1: [
      "/anomalies/meg1.png",
    ],
    2: [
      "/anomalies/juliana4.png",
    ],
  },
    p4: {
      0:[
        "/anomalies/gloss.png"
      ],
    1: [
       "/anomalies/camila1.png",
    ],
    2:[
      "/anomalies/camila3.png",
    ]
  },
    p5: {
       0: [
      "/anomalies/sorriso.png",
    ],
    1: [
      "/anomalies/lucas2.png",
    ],
    2: [
       "/anomalies/lucas3.png",  
    ],
  },
   
   p6: {
    0:[
    "/anomalies/justiceiro.png"
    ],
    1: [
     "/anomalies/marlon1.png",
    ],
    2: [
       "/anomalies/marlon2.png", 
    ],
  },
  p7 : {
    0:[
      "/anomalies/luz.png"
    ],
    1:[
      "/anomalies/vanessa.png"
    ],
    2:[
      "/anomalies/vanessa3.png"
    ]
  },
     p8: {
      0:[
        "/anomalies/beatriz3.png"
      ],
      1:[
        "/anomalies/beatriz4.png",
      ],

    2: [
       "/anomalies/beatriz2.png",
       
    ],
  },

};

export type AnomalyKind = "name" | "photo" | "bio" |"age"|"location";

export type DayProfile = Profile & {
  hasAnomaly: boolean;
  anomalyKind?: AnomalyKind;
  anomalyPhotoIndex?: number; // index 0-2 when anomalyKind === "photo"
};

// Deterministic PRNG so each (run, day) is stable
function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 10), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashStr(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function generateDay(runSeed: string, day: number): DayProfile[] {
  // Day 1: always pristine
  if (day === 1) {
    return CANONICAL_PROFILES.map((p) => ({ ...p, hasAnomaly: false }));
  }
  if (day === 10) {
  return FINAL_DAY_PROFILES.map((p) => ({
    ...p,
    hasAnomaly: true,
  }));
}

  const rand = mulberry32(hashStr(`${runSeed}::day-${day}`));

  // 75% é possível que o dia apresente uma única anomalia oculta entre os 8 perfis.
  // Nos outros 25%, o cenário está totalmente limpo — o jogador não deve confiar em nada.
  const dayHasAnomaly = rand() < 0.75;
  const baseline = CANONICAL_PROFILES.map((p) => ({ ...p, hasAnomaly: false }));
  if (!dayHasAnomaly) return baseline;

 const targetIdx = Math.floor(rand() * CANONICAL_PROFILES.length);

// Sorteia se aparecerá 1 ou 2 anomalias
const anomalyCount = rand() < 0.5 ? 1 : 2;

// Escolhe perfis diferentes para receber as anomalias
const targetIndices: number[] = [];

while (targetIndices.length < anomalyCount) {
  const targetIdx = Math.floor(
    rand() * CANONICAL_PROFILES.length
  );

  if (!targetIndices.includes(targetIdx)) {
    targetIndices.push(targetIdx);
  }
}

// Aplica uma anomalia em cada perfil sorteado
for (const targetIdx of targetIndices) {
  let kind: AnomalyKind;

  if (day <= 4) {
    kind = ["name", "age", "bio", "photo", "location"][
      Math.floor(rand() * 5)
    ] as AnomalyKind;

  } else if (day <= 5) {
    kind = ["bio", "location"][
      Math.floor(rand() * 2)
    ] as AnomalyKind;

  } else if (day === 6) {
    kind = ["age", "bio"][
      Math.floor(rand() * 2)
    ] as AnomalyKind;

  } else {
    kind = "photo";
  }

  const p = CANONICAL_PROFILES[targetIdx];

  const modified: DayProfile = {
    ...p,
    hasAnomaly: true,
    anomalyKind: kind,
  };

  if (kind === "name") {
    const nameAnomalies = PROFILE_NAME_ANOMALIES[p.id];

    if (nameAnomalies?.length) {
      modified.name =
        nameAnomalies[
          Math.floor(rand() * nameAnomalies.length)
        ];
    }

  } else if (kind === "bio") {
    const bioAnomalies = PROFILE_BIO_ANOMALIES[p.id];

    if (bioAnomalies?.length) {
      modified.bio =
        bioAnomalies[
          Math.floor(rand() * bioAnomalies.length)
        ];
    }

  } else if (kind === "age") {
    modified.age =
      ANOMALY_AGE[
        Math.floor(rand() * ANOMALY_AGE.length)
      ];

  } else if (kind === "photo") {
    const profileAnomalies = PROFILE_ANOMALIES[p.id];

    if (profileAnomalies) {
      const availableSlots = Object.keys(profileAnomalies).map(
        (k) => Number(k) as 0 | 1 | 2
      );

      if (availableSlots.length > 0) {
        const slot =
          availableSlots[
            Math.floor(rand() * availableSlots.length)
          ];

        const anomalyOptions = profileAnomalies[slot];

        if (anomalyOptions?.length) {
          const chosenAnomaly =
            anomalyOptions[
              Math.floor(rand() * anomalyOptions.length)
            ];

          const newPhotos = [...p.photos] as [
            string,
            string,
            string
          ];

          newPhotos[slot] = chosenAnomaly;
          modified.photos = newPhotos;
          modified.anomalyPhotoIndex = slot;
        }
      }
    }

  } else if (kind === "location") {
    const locationAnomalies = PROFILE_LOCATION_ANOMALIES[p.id];

    if (locationAnomalies?.length) {
      modified.location =
        locationAnomalies[
          Math.floor(rand() * locationAnomalies.length)
        ];
    }
  }

  baseline[targetIdx] = modified;
}

return baseline;

}