import type { Category, RatingSource, PriceRange } from '@/domain';
import type { EditorialSignals } from '@/scoring/consensus';

export interface SeedRating {
  source: RatingSource | 'opentable';
  score: number; // already on the 0–10 axis
  max_score?: number;
  review_count?: number;
}

export interface SeedRestaurant {
  name: string;
  category: Category;
  zone?: string;
  city?: string;
  region?: string;
  country?: string;
  price_range?: PriceRange;
  latitude?: number;
  longitude?: number;
  dish_notes?: string;
  ratings?: SeedRating[];
  editorial?: EditorialSignals;
}

// Generated from the user's curated eat-list + Lisbon_Restaurant_Ratings.md
// (docs/research/gen_seed.py). MD scores = human-verified; research scores =
// web-researched via workflow agents. Restaurants without ratings are unscored.
export const lisbonSeed: SeedRestaurant[] = [
  {
    "name": "Adega das Gravatas",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5,
        "review_count": 1002
      }
    ],
    "latitude": 38.760503,
    "longitude": -9.187749
  },
  {
    "name": "Cervejaria Trindade",
    "category": "cervejaria",
    "zone": "Chiado",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.1,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 7,
        "max_score": 5
      }
    ],
    "latitude": 38.712445,
    "longitude": -9.142412
  },
  {
    "name": "Omakase WA",
    "category": "other",
    "zone": "Alfama",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.9,
        "max_score": 10,
        "review_count": 86
      }
    ],
    "latitude": 38.71177,
    "longitude": -9.12838
  },
  {
    "name": "Natraj Tandoori",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5
      }
    ],
    "latitude": 38.71976,
    "longitude": -9.157538
  },
  {
    "name": "Potzalia / RePotzalia",
    "category": "other",
    "zone": "São Sebastião",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 6.8,
        "max_score": 5
      },
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5
      }
    ],
    "editorial": {
      "pressMentions": 1
    },
    "latitude": 38.734074,
    "longitude": -9.153868
  },
  {
    "name": "Gambrinus",
    "category": "other",
    "zone": "Baixa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5
      },
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5
      }
    ],
    "latitude": 38.715302,
    "longitude": -9.139776
  },
  {
    "name": "Kungfu Noodles",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10,
        "review_count": 574
      }
    ],
    "latitude": 38.72904,
    "longitude": -9.145976
  },
  {
    "name": "Delphi Cheesesteak",
    "category": "other",
    "zone": "Baixa/Chiado",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 40
      }
    ],
    "editorial": {
      "best101": true
    },
    "latitude": 38.710341,
    "longitude": -9.140161
  },
  {
    "name": "Essencial",
    "category": "other",
    "zone": "Bairro Alto",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "editorial": {
      "best101": true,
      "inMichelinGuide": true
    },
    "latitude": 38.713392,
    "longitude": -9.145552,
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 665
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 115
      }
    ]
  },
  {
    "name": "Sushisaito",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "editorial": {
      "pressMentions": 1
    },
    "latitude": 38.707751,
    "longitude": -9.136592,
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 257
      }
    ]
  },
  {
    "name": "Cortesia",
    "category": "other",
    "zone": "Campo de Ourique",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.3,
        "max_score": 10,
        "review_count": 2534
      },
      {
        "source": "tripadvisor",
        "score": 6.8,
        "max_score": 5
      }
    ],
    "latitude": 38.719138,
    "longitude": -9.165771
  },
  {
    "name": "JNcQUOI Avenida",
    "category": "other",
    "zone": "Av. Liberdade",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "cozido (monthly Cozido à Portuguesa event, last Sunday, €45)",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.6,
        "max_score": 10,
        "review_count": 3563
      }
    ],
    "latitude": 38.719235,
    "longitude": -9.144013
  },
  {
    "name": "O Nobre",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "cozido",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.5,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5
      }
    ],
    "editorial": {
      "best101": true
    },
    "latitude": 38.743379,
    "longitude": -9.144191
  },
  {
    "name": "Solar dos Presuntos",
    "category": "other",
    "zone": "Restauradores",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "cozido",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 6600
      },
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5
      }
    ],
    "latitude": 38.717744,
    "longitude": -9.141728
  },
  {
    "name": "Pap'Açorda",
    "category": "other",
    "zone": "Cais do Sodré",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.3,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 7.4,
        "max_score": 5
      }
    ],
    "latitude": 38.706737,
    "longitude": -9.146061
  },
  {
    "name": "Imperial de Campo de Ourique",
    "category": "other",
    "zone": "Campo de Ourique",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 75
      }
    ],
    "latitude": 38.719144,
    "longitude": -9.168273
  },
  {
    "name": "Fismuler",
    "category": "other",
    "zone": "São Sebastião",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "pão chinês com tártaro de carabineiro",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5
      }
    ],
    "latitude": 38.734074,
    "longitude": -9.153868
  },
  {
    "name": "Turvo",
    "category": "other",
    "zone": "Areeiro/Alameda",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5
      }
    ],
    "latitude": 38.75762,
    "longitude": -9.096888
  },
  {
    "name": "Quack Shack",
    "category": "other",
    "zone": "Alvalade",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 10,
        "max_score": 5
      }
    ],
    "latitude": 38.747321,
    "longitude": -9.139588
  },
  {
    "name": "Fogo by Alexandre Silva",
    "category": "other",
    "zone": "Príncipe Real",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.1,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5
      }
    ],
    "editorial": {
      "best101": true
    },
    "latitude": 38.716682,
    "longitude": -9.148606
  },
  {
    "name": "Libertà Kitchen",
    "category": "other",
    "zone": "Av. Liberdade",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 8.7,
        "max_score": 10,
        "review_count": 95
      },
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 88
      },
      {
        "source": "google",
        "score": 9,
        "max_score": 5
      }
    ],
    "editorial": {
      "timeOut": true,
      "pressMentions": 1
    },
    "latitude": 38.774027,
    "longitude": -9.235771
  },
  {
    "name": "Soya Noodle Bar",
    "category": "other",
    "zone": "Saldanha",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "latitude": 38.734719,
    "longitude": -9.145247
  },
  {
    "name": "Teimar",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.1,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5
      }
    ],
    "editorial": {
      "best101": true
    },
    "latitude": 38.718292,
    "longitude": -9.165953
  },
  {
    "name": "Alfredo",
    "category": "other",
    "zone": "Beato/Arroios",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5
      }
    ],
    "editorial": {
      "pressMentions": 1
    },
    "latitude": 38.733752,
    "longitude": -9.131191
  },
  {
    "name": "Jaguar (Tasco)",
    "category": "other",
    "zone": "Avenidas Novas",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 125
      }
    ],
    "latitude": 38.736436,
    "longitude": -9.149825
  },
  {
    "name": "Gohan",
    "category": "other",
    "zone": "Cais do Sodré",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "sushi",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 10,
        "max_score": 5,
        "review_count": 23
      }
    ],
    "latitude": 38.706155,
    "longitude": -9.146827
  },
  {
    "name": "Paloma Negra",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "mexicano",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 10,
        "max_score": 5,
        "review_count": 3
      }
    ],
    "latitude": 38.707751,
    "longitude": -9.136592
  },
  {
    "name": "Restaurante Cerqueira",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 921
      }
    ],
    "editorial": {
      "best101": true,
      "pressMentions": 1
    },
    "latitude": 38.715843,
    "longitude": -9.138537
  },
  {
    "name": "Sabores do Sichuan",
    "category": "other",
    "zone": "Martim Moniz",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5
      }
    ],
    "latitude": 38.743232,
    "longitude": -9.139645
  },
  {
    "name": "Canalha",
    "category": "other",
    "zone": "Alvalade",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.3,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5
      }
    ],
    "editorial": {
      "inMichelinGuide": true,
      "repsolSoles": 1,
      "best101": true
    },
    "latitude": 38.697397,
    "longitude": -9.193712
  },
  {
    "name": "Polémico",
    "category": "other",
    "zone": "Rato",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "editorial": {
      "timeOut": true,
      "pressMentions": 1
    },
    "latitude": 38.720103,
    "longitude": -9.154839,
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 259
      },
      {
        "source": "tripadvisor",
        "score": 7.8,
        "max_score": 5,
        "review_count": 7
      }
    ]
  },
  {
    "name": "Vida de Tasca",
    "category": "tasca",
    "zone": "Alvalade",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 6
      }
    ],
    "latitude": 38.747321,
    "longitude": -9.139588
  },
  {
    "name": "Sophia Pizzoteca",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.2,
        "max_score": 10,
        "review_count": 206
      }
    ],
    "latitude": 38.707751,
    "longitude": -9.136592
  },
  {
    "name": "Sihi Mama Dumplings",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "dumplings",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.6,
        "max_score": 5,
        "review_count": 10
      }
    ],
    "latitude": 38.707751,
    "longitude": -9.136592
  },
  {
    "name": "Lá Joya Cantina",
    "category": "other",
    "zone": "São Bento",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7,
        "max_score": 5
      }
    ],
    "latitude": 38.711033,
    "longitude": -9.153155
  },
  {
    "name": "Kureiji Izakaya",
    "category": "other",
    "zone": "Cais do Sodré",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.5,
        "max_score": 10
      }
    ],
    "latitude": 38.706155,
    "longitude": -9.146827
  },
  {
    "name": "Galeto",
    "category": "other",
    "zone": "Saldanha",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7,
        "max_score": 5,
        "review_count": 713
      }
    ],
    "latitude": 38.735717,
    "longitude": -9.144929
  },
  {
    "name": "Sky City Sichuan",
    "category": "other",
    "zone": "Areeiro",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "latitude": 38.741385,
    "longitude": -9.132185,
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 252
      }
    ]
  },
  {
    "name": "Bairro do Avillez",
    "category": "other",
    "zone": "Chiado",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "arroz de limão",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.2,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 7.8,
        "max_score": 5
      },
      {
        "source": "google",
        "score": 8.4,
        "max_score": 5
      }
    ],
    "latitude": 38.712253,
    "longitude": -9.142344
  },
  {
    "name": "Santa Joana",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10
      },
      {
        "source": "opentable",
        "score": 9.8,
        "max_score": 5
      }
    ],
    "editorial": {
      "inMichelinGuide": true
    },
    "latitude": 38.725562,
    "longitude": -9.14726
  },
  {
    "name": "O Galito",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 146
      }
    ],
    "latitude": 38.757657,
    "longitude": -9.186602
  },
  {
    "name": "Cervejaria Sem Vergonha",
    "category": "cervejaria",
    "zone": "Chiado",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9,
        "max_score": 10,
        "review_count": 1685
      }
    ],
    "latitude": 38.717705,
    "longitude": -9.156818
  },
  {
    "name": "As Parreiras",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5
      }
    ],
    "latitude": 38.722628,
    "longitude": -9.144769
  },
  {
    "name": "Restaurante A Gina",
    "category": "other",
    "zone": "Parque Mayer",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 8.4,
        "max_score": 5,
        "review_count": 4297
      }
    ],
    "latitude": 38.7185,
    "longitude": -9.146794
  },
  {
    "name": "Retasco",
    "category": "other",
    "zone": "Benfica",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 1130
      }
    ],
    "latitude": 38.748171,
    "longitude": -9.199477
  },
  {
    "name": "Marítima de Xabregas",
    "category": "other",
    "zone": "Xabregas",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "bacalhau",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.1,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 7.8,
        "max_score": 5
      }
    ],
    "latitude": 38.726623,
    "longitude": -9.110578
  },
  {
    "name": "Ryōshi",
    "category": "other",
    "zone": "Cais do Sodré",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.5,
        "max_score": 10,
        "review_count": 1014
      }
    ],
    "editorial": {
      "best101": true
    },
    "latitude": 38.708884,
    "longitude": -9.149365
  },
  {
    "name": "Kau Pastrami House",
    "category": "other",
    "zone": "Saldanha",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "latitude": 38.734719,
    "longitude": -9.145247,
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 471
      },
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 6
      }
    ],
    "editorial": {
      "timeOut": true
    }
  },
  {
    "name": "Snob",
    "category": "other",
    "zone": "Chiado/C. Sodré",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.5,
        "max_score": 10
      }
    ],
    "editorial": {
      "best101": true
    },
    "latitude": 38.717447,
    "longitude": -9.156639
  },
  {
    "name": "Pils",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5
      }
    ],
    "latitude": 38.725901,
    "longitude": -9.146209
  },
  {
    "name": "Uma (Marisqueira Uma)",
    "category": "marisqueira",
    "zone": "Baixa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 3200
      }
    ],
    "latitude": 38.712028,
    "longitude": -9.138718
  },
  {
    "name": "Tasca Abaladiça",
    "category": "tasca",
    "zone": "Rego",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 65
      }
    ],
    "latitude": 38.707751,
    "longitude": -9.136592
  },
  {
    "name": "Bica do Sapato",
    "category": "other",
    "zone": "Santa Apolónia",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.2,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5
      }
    ],
    "latitude": 38.714087,
    "longitude": -9.121248
  },
  {
    "name": "Duna Kebab",
    "category": "other",
    "zone": "Saldanha",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "latitude": 38.734719,
    "longitude": -9.145247,
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 272
      }
    ],
    "editorial": {
      "timeOut": true,
      "pressMentions": 1
    }
  },
  {
    "name": "Barbela C.P.M.",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "peixe, snites",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.6,
        "max_score": 10
      }
    ],
    "latitude": 38.707751,
    "longitude": -9.136592
  },
  {
    "name": "Fófó grelhados",
    "category": "other",
    "zone": "Benfica",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "sardinhas, pratos tugas",
    "ratings": [
      {
        "source": "google",
        "score": 8,
        "max_score": 5,
        "review_count": 674
      }
    ],
    "latitude": 38.748171,
    "longitude": -9.199477
  },
  {
    "name": "Lucimar",
    "category": "other",
    "zone": "São Sebastião",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 4977
      }
    ],
    "editorial": {
      "timeOut": true
    },
    "latitude": 38.743048,
    "longitude": -9.155837
  },
  {
    "name": "A Galé dos Manos",
    "category": "other",
    "zone": "Benfica",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.6,
        "max_score": 5
      },
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5
      }
    ],
    "latitude": 38.743108,
    "longitude": -9.199461
  },
  {
    "name": "Dom Leitão",
    "category": "other",
    "zone": "Pina Manique",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "leitão",
    "ratings": [
      {
        "source": "google",
        "score": 8.2,
        "max_score": 5
      }
    ],
    "latitude": 38.737133,
    "longitude": -9.204995
  },
  {
    "name": "Tonga",
    "category": "other",
    "zone": "Benfica",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "frango à passarinho",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7,
        "max_score": 5
      }
    ],
    "latitude": 38.752278,
    "longitude": -9.196944
  },
  {
    "name": "Magano",
    "category": "other",
    "zone": "Campo de Ourique",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 829
      }
    ],
    "latitude": 38.717088,
    "longitude": -9.165442
  },
  {
    "name": "Gancho",
    "category": "other",
    "zone": "Alfama",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 10,
        "max_score": 5
      }
    ],
    "editorial": {
      "best101": true,
      "timeOut": true
    },
    "latitude": 38.71177,
    "longitude": -9.12838
  },
  {
    "name": "Coelho da Rocha",
    "category": "other",
    "zone": "Campo de Ourique",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5
      },
      {
        "source": "google",
        "score": 8.6,
        "max_score": 5
      }
    ],
    "latitude": 38.716518,
    "longitude": -9.16478
  },
  {
    "name": "Tinto e Brasa",
    "category": "other",
    "zone": "Rato/Amoreiras",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.5,
        "max_score": 10,
        "review_count": 2100
      },
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5
      },
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 1180
      }
    ],
    "editorial": {
      "timeOut": true
    },
    "latitude": 38.720911,
    "longitude": -9.155868
  },
  {
    "name": "Belmiro",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "ovos à Belmiro, arroz de perdiz",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.1,
        "max_score": 10,
        "review_count": 800
      },
      {
        "source": "tripadvisor",
        "score": 7.6,
        "max_score": 5,
        "review_count": 43
      }
    ],
    "latitude": 38.793871,
    "longitude": -9.234113
  },
  {
    "name": "Do Beco padaria e brunch",
    "category": "other",
    "zone": "Estefânia",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 1075
      }
    ],
    "latitude": 38.73249,
    "longitude": -9.140957
  },
  {
    "name": "Browers Beato",
    "category": "other",
    "zone": "Beato",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "sports & beer hall",
    "ratings": [
      {
        "source": "thefork",
        "score": 8.7,
        "max_score": 10,
        "review_count": 1024
      },
      {
        "source": "tripadvisor",
        "score": 6,
        "max_score": 5,
        "review_count": 21
      }
    ],
    "latitude": 38.731708,
    "longitude": -9.107496
  },
  {
    "name": "O Lâmina",
    "category": "other",
    "zone": "Avenidas Novas",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10,
        "review_count": 316
      }
    ],
    "editorial": {
      "pressMentions": 2
    },
    "latitude": 38.736436,
    "longitude": -9.149825
  },
  {
    "name": "Gunpowder",
    "category": "other",
    "zone": "Chiado",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10,
        "review_count": 650
      },
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5
      }
    ],
    "latitude": 38.74093,
    "longitude": -9.284673
  },
  {
    "name": "Pinóquio",
    "category": "other",
    "zone": "Restauradores",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.8,
        "max_score": 5
      },
      {
        "source": "google",
        "score": 8.6,
        "max_score": 5
      }
    ],
    "latitude": 38.715459,
    "longitude": -9.14074
  },
  {
    "name": "Da Noi",
    "category": "other",
    "zone": "Lapa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "latitude": 38.7088,
    "longitude": -9.156144,
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 634
      },
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5,
        "review_count": 50
      }
    ]
  },
  {
    "name": "Copo Largo",
    "category": "other",
    "zone": "Alfama/Mouraria",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "tasca",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 33
      }
    ],
    "editorial": {
      "pressMentions": 1
    },
    "latitude": 38.711624,
    "longitude": -9.135465
  },
  {
    "name": "Boteco Arandu",
    "category": "other",
    "zone": "Entrecampos",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "latitude": 38.747046,
    "longitude": -9.148202,
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5
      }
    ],
    "editorial": {
      "timeOut": true,
      "pressMentions": 3
    }
  },
  {
    "name": "Palms Pizzeria",
    "category": "other",
    "zone": "Chiado/C. Sodré",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "NY slice",
    "editorial": {
      "timeOut": true
    },
    "latitude": 38.707751,
    "longitude": -9.136592,
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 200
      }
    ]
  },
  {
    "name": "Maria Peixeira",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9,
        "max_score": 10
      },
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5
      }
    ],
    "latitude": 38.707751,
    "longitude": -9.136592
  },
  {
    "name": "L-Meat by Maria Peixeira",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "meat-focused",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10,
        "review_count": 1252
      }
    ],
    "latitude": 38.707751,
    "longitude": -9.136592
  },
  {
    "name": "A Carvoaria",
    "category": "other",
    "zone": "Arroios",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "posta mirandesa",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 850
      }
    ],
    "latitude": 38.72316,
    "longitude": -9.132613
  },
  {
    "name": "Taberna do Quelha",
    "category": "tasca",
    "zone": "Avenidas Novas",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "açorda",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5
      }
    ],
    "latitude": 38.734077,
    "longitude": -9.147832
  },
  {
    "name": "Maruoko",
    "category": "other",
    "zone": "Belém",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "okonomiyaki",
    "latitude": 38.705542,
    "longitude": -9.213226,
    "ratings": [
      {
        "source": "google",
        "score": 9.8,
        "max_score": 5,
        "review_count": 147
      }
    ],
    "editorial": {
      "timeOut": true,
      "pressMentions": 1
    }
  },
  {
    "name": "Asitique",
    "category": "other",
    "zone": "Avenidas Novas",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10,
        "review_count": 190
      }
    ],
    "editorial": {
      "timeOut": true
    },
    "latitude": 38.736436,
    "longitude": -9.149825
  },
  {
    "name": "Regabofe",
    "category": "other",
    "zone": "São Sebastião",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "latitude": 38.734074,
    "longitude": -9.153868,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 10,
        "max_score": 5
      }
    ],
    "editorial": {
      "timeOut": true
    }
  },
  {
    "name": "Kerala",
    "category": "other",
    "zone": "Anjos",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 142
      }
    ],
    "editorial": {
      "timeOut": true
    },
    "latitude": 38.727447,
    "longitude": -9.136674
  },
  {
    "name": "Ramen Joe",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "ramen",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5
      }
    ],
    "editorial": {
      "timeOut": true
    },
    "latitude": 38.728868,
    "longitude": -9.14459
  },
  {
    "name": "Mitsu",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "omakase",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5
      }
    ],
    "editorial": {
      "best101": true
    },
    "latitude": 38.729082,
    "longitude": -9.147088
  },
  {
    "name": "Faminto",
    "category": "other",
    "zone": "Santos",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "fire/parrilla steakhouse",
    "ratings": [
      {
        "source": "thefork",
        "score": 8.8,
        "max_score": 10
      }
    ],
    "latitude": 38.706291,
    "longitude": -9.154657
  },
  {
    "name": "Vá-Vá Cervejaria",
    "category": "cervejaria",
    "zone": "Alvalade",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 6,
        "max_score": 5
      }
    ],
    "latitude": 38.749529,
    "longitude": -9.142551
  },
  {
    "name": "Mammarua",
    "category": "other",
    "zone": "Beato",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "Sardinian",
    "latitude": 38.731708,
    "longitude": -9.107496,
    "editorial": {
      "timeOut": true,
      "pressMentions": 1
    }
  },
  {
    "name": "Petisco Saloio",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 256
      }
    ],
    "editorial": {
      "timeOut": true
    },
    "latitude": 38.707751,
    "longitude": -9.136592
  },
  {
    "name": "Grenache",
    "category": "other",
    "zone": "Alfama",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 280
      }
    ],
    "editorial": {
      "michelinStars": 1
    },
    "latitude": 38.712436,
    "longitude": -9.131601
  },
  {
    "name": "Alpendre",
    "category": "other",
    "zone": "Alfama",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5,
        "review_count": 1681
      },
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 2374
      }
    ],
    "editorial": {
      "pressMentions": 1
    },
    "latitude": 38.71177,
    "longitude": -9.12838
  },
  {
    "name": "Iru (IRÚ) Omakase",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "omakase",
    "latitude": 38.707751,
    "longitude": -9.136592,
    "ratings": [
      {
        "source": "google",
        "score": 9.8,
        "max_score": 5,
        "review_count": 142
      }
    ],
    "editorial": {
      "timeOut": true
    }
  },
  {
    "name": "Ueno Omakase",
    "category": "other",
    "zone": "Campo Grande",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "omakase",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.7,
        "max_score": 10
      }
    ],
    "latitude": 38.753554,
    "longitude": -9.156403
  },
  {
    "name": "Katsu Asian Bistro",
    "category": "other",
    "zone": "Cais do Sodré",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "katsu sandos",
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 1600
      }
    ],
    "latitude": 38.706155,
    "longitude": -9.146827
  },
  {
    "name": "Yokocho",
    "category": "other",
    "zone": "São Bento",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "ramen",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10,
        "review_count": 22
      }
    ],
    "latitude": 38.711033,
    "longitude": -9.153155
  },
  {
    "name": "Scusa",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "Italian",
    "ratings": [
      {
        "source": "thefork",
        "score": 9.1,
        "max_score": 10,
        "review_count": 1800
      }
    ],
    "latitude": 38.707751,
    "longitude": -9.136592
  },
  {
    "name": "Cantinho da Ameixoeira",
    "category": "other",
    "zone": "Ameixoeira",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 291
      }
    ],
    "editorial": {
      "timeOut": true
    },
    "latitude": 38.783959,
    "longitude": -9.157451
  },
  {
    "name": "Pateo 13",
    "category": "other",
    "zone": "Alfama",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 103
      },
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5,
        "review_count": 1540
      }
    ],
    "latitude": 38.711711,
    "longitude": -9.127736
  },
  {
    "name": "ÀCosta by Olivier",
    "category": "other",
    "zone": "Santa Maria Maior",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "seafood, river views",
    "ratings": [
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5,
        "review_count": 775
      }
    ],
    "latitude": 38.712237,
    "longitude": -9.135738
  },
  {
    "name": "Cantina Hindu",
    "category": "other",
    "zone": "Lumiar",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "vegetarian buffet",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 71
      }
    ],
    "latitude": 38.769783,
    "longitude": -9.174744
  },
  {
    "name": "Tomorrow at 9",
    "category": "other",
    "zone": "Rua Viriato 9B",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 1031
      },
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 18
      }
    ],
    "latitude": 38.730085,
    "longitude": -9.148511
  },
  {
    "name": "Mourense",
    "category": "other",
    "zone": "Sete Rios",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "dish_notes": "take away",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 14
      }
    ],
    "latitude": 38.746533,
    "longitude": -9.167986
  },
  {
    "name": "Tasquinha de Benfica",
    "category": "tasca",
    "zone": "Benfica",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 8.6,
        "max_score": 5,
        "review_count": 105
      },
      {
        "source": "tripadvisor",
        "score": 10,
        "max_score": 5,
        "review_count": 1
      }
    ],
    "editorial": {
      "pressMentions": 1
    },
    "latitude": 38.751574,
    "longitude": -9.20618
  },
  {
    "name": "Nepal (unresolved)",
    "category": "other",
    "zone": "Lisboa",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "latitude": 38.735119,
    "longitude": -9.134204
  },
  {
    "name": "Casa Galega",
    "category": "other",
    "zone": "Paço de Arcos",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.701586,
    "longitude": -9.290442,
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 160
      },
      {
        "source": "thefork",
        "score": 9.7,
        "max_score": 10,
        "review_count": 2441
      }
    ],
    "editorial": {
      "pressMentions": 1
    }
  },
  {
    "name": "Blitz Costa Pizza",
    "category": "other",
    "zone": "Costa da Caparica",
    "city": "Almada",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 500
      }
    ],
    "editorial": {
      "timeOut": true,
      "pressMentions": 1
    },
    "latitude": 38.644517,
    "longitude": -9.233607
  },
  {
    "name": "Relento",
    "category": "other",
    "zone": "Algés",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.4,
        "max_score": 5,
        "review_count": 455
      }
    ],
    "latitude": 38.699534,
    "longitude": -9.229691
  },
  {
    "name": "Damasqino",
    "category": "other",
    "zone": "Almada",
    "city": "Almada",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 1922
      },
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5,
        "review_count": 77
      }
    ],
    "latitude": 38.676455,
    "longitude": -9.170463
  },
  {
    "name": "Bogotá (Cervejaria Bogotá)",
    "category": "cervejaria",
    "zone": "Rua Santos Mattos",
    "city": "Amadora",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 31
      },
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 24
      }
    ],
    "latitude": 38.758959,
    "longitude": -9.236523
  },
  {
    "name": "O Pescador (Lagamecas)",
    "category": "other",
    "zone": "Lagameças",
    "city": "Palmela",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.613762,
    "longitude": -8.761201
  },
  {
    "name": "Honor Sushi",
    "category": "other",
    "zone": "Charneca da Caparica",
    "city": "Almada",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "sushi",
    "latitude": 38.614568,
    "longitude": -9.19092,
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 1683
      },
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5
      }
    ]
  },
  {
    "name": "Churrasco da Amoreirinha",
    "category": "other",
    "zone": "Santo Estêvão, Benavente",
    "city": "Santarém",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 39.236364,
    "longitude": -8.686708,
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5,
        "review_count": 135
      }
    ]
  },
  {
    "name": "Tasca do Toninho",
    "category": "tasca",
    "zone": "Setúbal",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.524178,
    "longitude": -8.893234,
    "ratings": [
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5,
        "review_count": 758
      },
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 90
      }
    ],
    "editorial": {
      "timeOut": true
    }
  },
  {
    "name": "Kappo",
    "category": "other",
    "zone": "Cascais",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 277
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 54
      }
    ],
    "editorial": {
      "michelinStars": 1,
      "inMichelinGuide": true,
      "repsolSoles": 1,
      "pressMentions": 2
    },
    "latitude": 38.696892,
    "longitude": -9.420449,
    "price_range": "€€€€"
  },
  {
    "name": "Tasquinha da Costa",
    "category": "tasca",
    "zone": "Costa da Caparica",
    "city": "Almada",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "peixe",
    "latitude": 38.644517,
    "longitude": -9.233607,
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 219
      },
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 47
      }
    ]
  },
  {
    "name": "Kau Barbecue",
    "category": "other",
    "zone": "Malveira",
    "city": "Mafra",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "churrasco",
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 370
      }
    ],
    "editorial": {
      "timeOut": true,
      "pressMentions": 4
    },
    "latitude": 38.928632,
    "longitude": -9.258014
  },
  {
    "name": "Velho Lídia",
    "category": "other",
    "zone": "Setúbal",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.522363,
    "longitude": -8.815328
  },
  {
    "name": "Casa Piano",
    "category": "other",
    "zone": "Cabanas de Viriato",
    "city": "Viseu",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "enguias",
    "ratings": [
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5,
        "review_count": 876
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 160
      },
      {
        "source": "thefork",
        "score": 9.2,
        "max_score": 10,
        "review_count": 455
      }
    ],
    "latitude": 40.657471,
    "longitude": -7.913866
  },
  {
    "name": "Genoma Sushi",
    "category": "other",
    "zone": "São Domingos de Rana",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "sushi",
    "latitude": 38.70729,
    "longitude": -9.346953,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.6,
        "max_score": 5,
        "review_count": 24
      },
      {
        "source": "thefork",
        "score": 9.5,
        "max_score": 10,
        "review_count": 2494
      }
    ]
  },
  {
    "name": "3 Marmelos",
    "category": "other",
    "zone": "Évora",
    "city": "Évora",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.570774,
    "longitude": -7.909281,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 67
      }
    ],
    "editorial": {
      "pressMentions": 1
    }
  },
  {
    "name": "Taberna Lura",
    "category": "tasca",
    "zone": "Baião",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 41.15022,
    "longitude": -8.61035,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.6,
        "max_score": 5,
        "review_count": 41
      }
    ],
    "editorial": {
      "pressMentions": 1
    }
  },
  {
    "name": "Pensão Borges",
    "category": "other",
    "zone": "Baião",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5,
        "review_count": 1374
      },
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 376
      }
    ],
    "latitude": 41.15022,
    "longitude": -8.61035
  },
  {
    "name": "Tasquinha do Fumo",
    "category": "tasca",
    "zone": "Baião",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 41.15022,
    "longitude": -8.61035,
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 1571
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 441
      }
    ],
    "editorial": {
      "pressMentions": 2
    }
  },
  {
    "name": "Manjar do Marquês",
    "category": "other",
    "zone": "Pombal",
    "city": "Pombal",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "arroz de pato",
    "latitude": 39.916185,
    "longitude": -8.627917,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.6,
        "max_score": 5,
        "review_count": 1048
      }
    ],
    "editorial": {
      "pressMentions": 1
    }
  },
  {
    "name": "Casa Espresso",
    "category": "other",
    "zone": "Porto",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "sandes de rojão",
    "latitude": 41.148721,
    "longitude": -8.615334,
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 128
      }
    ]
  },
  {
    "name": "Garagem 33",
    "category": "other",
    "zone": "Braga",
    "city": "Braga",
    "region": "portugal-other",
    "country": "Portugal",
    "editorial": {
      "pressMentions": 3
    },
    "latitude": 41.551058,
    "longitude": -8.428004,
    "ratings": [
      {
        "source": "google",
        "score": 8.6,
        "max_score": 5
      }
    ]
  },
  {
    "name": "Ninho",
    "category": "other",
    "zone": "Montijo",
    "city": "Montijo",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.706298,
    "longitude": -8.923056,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 492
      }
    ]
  },
  {
    "name": "Páteo Real",
    "category": "other",
    "zone": "Alter do Chão",
    "city": "Alter do Chão",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 39.198212,
    "longitude": -7.657725,
    "ratings": [
      {
        "source": "google",
        "score": 8.4,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 242
      }
    ]
  },
  {
    "name": "Sabores do Campo",
    "category": "other",
    "zone": "Pegões",
    "city": "Montijo",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.706085,
    "longitude": -8.974637,
    "ratings": [
      {
        "source": "thefork",
        "score": 9.6,
        "max_score": 10,
        "review_count": 222
      }
    ],
    "editorial": {
      "pressMentions": 1
    }
  },
  {
    "name": "A Casa do Pescador",
    "category": "other",
    "zone": "Montijo",
    "city": "Montijo",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.706085,
    "longitude": -8.974637,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 363
      }
    ]
  },
  {
    "name": "Girassol (Alcochete)",
    "category": "other",
    "zone": "Alcochete",
    "city": "Alcochete",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.75605,
    "longitude": -8.960844
  },
  {
    "name": "Girassol (Sarilhos)",
    "category": "other",
    "zone": "Sarilhos",
    "city": "Moita",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 1166
      },
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 178
      }
    ],
    "latitude": 38.68347,
    "longitude": -8.985547
  },
  {
    "name": "Grelha da Barra",
    "category": "other",
    "zone": "Oeiras",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 1583
      },
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5,
        "review_count": 132
      }
    ],
    "latitude": 38.68401,
    "longitude": -9.320117
  },
  {
    "name": "Yuko",
    "category": "other",
    "zone": "Porto",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 5233
      },
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 851
      }
    ],
    "latitude": 41.176348,
    "longitude": -8.585758
  },
  {
    "name": "Romeu e Julieta Hamburger",
    "category": "other",
    "zone": "Oeiras",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "hamburger",
    "latitude": 38.692578,
    "longitude": -9.312308,
    "ratings": [
      {
        "source": "thefork",
        "score": 9.6,
        "max_score": 10,
        "review_count": 1022
      }
    ],
    "editorial": {
      "pressMentions": 1
    }
  },
  {
    "name": "Tasquinha do Bento",
    "category": "tasca",
    "zone": "São Marcos",
    "city": "Sintra",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5,
        "review_count": 1114
      },
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5,
        "review_count": 27
      }
    ],
    "latitude": 38.74964,
    "longitude": -9.296861
  },
  {
    "name": "Mato à Vista",
    "category": "other",
    "zone": "Paderne",
    "city": "Albufeira",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "pratos de caça, feijoadas, cataplanas, peixe rei e peixe aranha frito",
    "latitude": 37.194405,
    "longitude": -8.222387,
    "ratings": [
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10,
        "review_count": 1060
      }
    ],
    "editorial": {
      "pressMentions": 1
    }
  },
  {
    "name": "Restaurante Ramires",
    "category": "other",
    "zone": "Guia",
    "city": "Albufeira",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "frango piri-piri",
    "ratings": [
      {
        "source": "google",
        "score": 8.6,
        "max_score": 5,
        "review_count": 6457
      },
      {
        "source": "tripadvisor",
        "score": 7.6,
        "max_score": 5,
        "review_count": 1492
      }
    ],
    "editorial": {
      "pressMentions": 1
    },
    "latitude": 37.12635,
    "longitude": -8.299264
  },
  {
    "name": "O Landim",
    "category": "other",
    "zone": "Alcobaça",
    "city": "Alcobaça",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 39.55192,
    "longitude": -8.97634,
    "ratings": [
      {
        "source": "thefork",
        "score": 9,
        "max_score": 10,
        "review_count": 820
      }
    ]
  },
  {
    "name": "Tia Isabel",
    "category": "other",
    "zone": "Braga",
    "city": "Braga",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 41.549464,
    "longitude": -8.406134,
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 3033
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 865
      },
      {
        "source": "thefork",
        "score": 9.5,
        "max_score": 10,
        "review_count": 3900
      }
    ]
  },
  {
    "name": "O Golfinho",
    "category": "other",
    "zone": "Barranco das Belharucas",
    "city": "Albufeira",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 37.091033,
    "longitude": -8.183536,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.8,
        "max_score": 5,
        "review_count": 405
      }
    ]
  },
  {
    "name": "Praia do Rey",
    "category": "other",
    "zone": "Charneca da Caparica",
    "city": "Almada",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.628551,
    "longitude": -9.197439
  },
  {
    "name": "Parrilha Natural",
    "category": "other",
    "zone": "Algarve",
    "city": "Algarve",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "Uruguayan parrilla",
    "latitude": 37.244922,
    "longitude": -8.195956,
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 980
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 1709
      }
    ]
  },
  {
    "name": "Bovino (Quinta do Lago)",
    "category": "other",
    "zone": "Quinta do Lago",
    "city": "Loulé",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 760
      },
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 890
      }
    ],
    "latitude": 37.032446,
    "longitude": -8.022659
  },
  {
    "name": "Verde e Branco",
    "category": "other",
    "zone": "Setúbal",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 130
      }
    ],
    "latitude": 38.530008,
    "longitude": -8.883522
  },
  {
    "name": "O Açude",
    "category": "other",
    "zone": "Coimbra",
    "city": "Coimbra",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 40.20761,
    "longitude": -8.438188,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 572
      },
      {
        "source": "thefork",
        "score": 9.1,
        "max_score": 10,
        "review_count": 644
      }
    ]
  },
  {
    "name": "Sierra Tramontana",
    "category": "other",
    "zone": "Palma",
    "city": "Mallorca",
    "region": "abroad",
    "country": "Spain",
    "latitude": 39.553225,
    "longitude": 2.729031
  },
  {
    "name": "LPA",
    "category": "other",
    "zone": "Ayamonte",
    "city": "Ayamonte",
    "region": "abroad",
    "country": "Spain",
    "latitude": 37.211568,
    "longitude": -7.408918,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 2033
      }
    ]
  },
  {
    "name": "Meraqi",
    "category": "other",
    "zone": "Ayamonte",
    "city": "Ayamonte",
    "region": "abroad",
    "country": "Spain",
    "latitude": 37.215797,
    "longitude": -7.406017,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 337
      }
    ]
  },
  {
    "name": "Mosteiro do Leitão",
    "category": "other",
    "zone": "Batalha",
    "city": "Batalha",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "leitão",
    "latitude": 39.648681,
    "longitude": -8.839186,
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 1275
      },
      {
        "source": "thefork",
        "score": 9,
        "max_score": 10,
        "review_count": 2490
      }
    ]
  },
  {
    "name": "O Cruzamento",
    "category": "other",
    "zone": "Grândola",
    "city": "Grândola",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.207774,
    "longitude": -8.561006,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 598
      }
    ]
  },
  {
    "name": "Aldêa",
    "category": "other",
    "zone": "Cabanas",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 39.143255,
    "longitude": -9.047082,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5,
        "review_count": 15
      }
    ]
  },
  {
    "name": "Punch",
    "category": "other",
    "zone": "Oeiras",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.695016,
    "longitude": -9.30524,
    "ratings": [
      {
        "source": "thefork",
        "score": 9.3,
        "max_score": 10,
        "review_count": 221
      }
    ]
  },
  {
    "name": "Almina",
    "category": "other",
    "zone": "Cascais",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.696892,
    "longitude": -9.420449,
    "ratings": [
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10,
        "review_count": 143
      }
    ]
  },
  {
    "name": "Zé Varunca",
    "category": "other",
    "zone": "Paço de Arcos",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.701586,
    "longitude": -9.290442,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 380
      }
    ],
    "editorial": {
      "timeOut": true
    }
  },
  {
    "name": "Intemporal",
    "category": "other",
    "zone": "Paço de Arcos",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "editorial": {
      "inMichelinGuide": true,
      "pressMentions": 9
    },
    "latitude": 38.701586,
    "longitude": -9.290442,
    "ratings": [
      {
        "source": "thefork",
        "score": 9.5,
        "max_score": 10,
        "review_count": 89
      }
    ]
  },
  {
    "name": "Bodega Brava",
    "category": "other",
    "zone": "Cascais",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.699432,
    "longitude": -9.419772,
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 339
      },
      {
        "source": "tripadvisor",
        "score": 10,
        "max_score": 5,
        "review_count": 23
      }
    ]
  },
  {
    "name": "Srikaya",
    "category": "other",
    "zone": "Setúbal",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.524178,
    "longitude": -8.893234,
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 462
      },
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5,
        "review_count": 22
      }
    ]
  },
  {
    "name": "Casa Ideal",
    "category": "other",
    "zone": "Trafaria",
    "city": "Almada",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.672918,
    "longitude": -9.23331,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 485
      }
    ]
  },
  {
    "name": "Restaurante Toninho",
    "category": "other",
    "zone": "Montijo",
    "city": "Montijo",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.706085,
    "longitude": -8.974637
  },
  {
    "name": "Voraz",
    "category": "other",
    "zone": "Barreiro",
    "city": "Barreiro",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.634066,
    "longitude": -9.047856,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5,
        "review_count": 106
      },
      {
        "source": "thefork",
        "score": 9.5,
        "max_score": 10
      }
    ]
  },
  {
    "name": "Calma Calma",
    "category": "other",
    "zone": "Setúbal",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "Italian",
    "latitude": 38.524178,
    "longitude": -8.893234,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 9
      }
    ]
  },
  {
    "name": "Mar Azul 2",
    "category": "other",
    "zone": "Setúbal",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "peixe",
    "latitude": 38.52548,
    "longitude": -8.887089
  },
  {
    "name": "Delícia",
    "category": "other",
    "zone": "Setúbal",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "bitoque",
    "latitude": 38.525223,
    "longitude": -8.893875,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 30
      }
    ]
  },
  {
    "name": "Chapa 7",
    "category": "other",
    "zone": "Santarém",
    "city": "Santarém",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 39.257745,
    "longitude": -8.682203,
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5,
        "review_count": 582
      }
    ]
  },
  {
    "name": "Atrevo",
    "category": "other",
    "zone": "Porto",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 269
      },
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5,
        "review_count": 268
      },
      {
        "source": "thefork",
        "score": 9.7,
        "max_score": 10,
        "review_count": 717
      }
    ],
    "editorial": {
      "inMichelinGuide": true,
      "pressMentions": 2
    },
    "latitude": 41.15022,
    "longitude": -8.61035
  },
  {
    "name": "Retiro do Capitanga",
    "category": "other",
    "zone": "Sintra",
    "city": "Sintra",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.835545,
    "longitude": -9.352237,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.4,
        "max_score": 5,
        "review_count": 128
      }
    ]
  },
  {
    "name": "Baco Coffee Lab",
    "category": "other",
    "zone": "Porto",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 41.153107,
    "longitude": -8.624205,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 10
      }
    ]
  },
  {
    "name": "O Cantinho do João",
    "category": "other",
    "zone": "Odivelas",
    "city": "Odivelas",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.790434,
    "longitude": -9.179262,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5,
        "review_count": 25
      }
    ]
  },
  {
    "name": "Sushi Pearl",
    "category": "other",
    "zone": "Algarve",
    "city": "Algarve",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "sushi",
    "latitude": 37.244922,
    "longitude": -8.195956,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.8,
        "max_score": 5,
        "review_count": 307
      }
    ]
  },
  {
    "name": "O Vitor (Póvoa de Lanhoso)",
    "category": "other",
    "zone": "Póvoa de Lanhoso",
    "city": "Póvoa de Lanhoso",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 41.575952,
    "longitude": -8.269952,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 684
      }
    ],
    "editorial": {
      "timeOut": true,
      "pressMentions": 2
    }
  },
  {
    "name": "O Típico da Bairrada",
    "category": "other",
    "zone": "Bairrada",
    "city": "Bairrada",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "leitão",
    "latitude": 39.646249,
    "longitude": -8.241342,
    "ratings": [
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5,
        "review_count": 2737
      },
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 292
      }
    ]
  },
  {
    "name": "Parreirinha de Algés",
    "category": "other",
    "zone": "Algés",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "sardinhas",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.8,
        "max_score": 5,
        "review_count": 26
      }
    ],
    "latitude": 38.698384,
    "longitude": -9.229454
  },
  {
    "name": "Enigma dos Mariscos",
    "category": "marisqueira",
    "zone": "Azeitão",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "mariscos",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5,
        "review_count": 21
      }
    ],
    "editorial": {
      "pressMentions": 1
    },
    "latitude": 38.539139,
    "longitude": -9.025645
  },
  {
    "name": "Deselegante",
    "category": "other",
    "zone": "Santarém",
    "city": "Santarém",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5,
        "review_count": 9
      }
    ],
    "editorial": {
      "pressMentions": 3
    },
    "latitude": 39.234568,
    "longitude": -8.684781
  },
  {
    "name": "Restaurante António",
    "category": "other",
    "zone": "Porto",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 241
      }
    ],
    "latitude": 41.186178,
    "longitude": -8.613136
  },
  {
    "name": "Fava Tonka",
    "category": "other",
    "zone": "Porto",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 115
      },
      {
        "source": "thefork",
        "score": 9.7,
        "max_score": 10,
        "review_count": 600
      }
    ],
    "latitude": 41.187603,
    "longitude": -8.70151
  },
  {
    "name": "O Victor (Montijo)",
    "category": "other",
    "zone": "Montijo",
    "city": "Montijo",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "peixe assado",
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 1204
      },
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 158
      }
    ],
    "latitude": 38.705876,
    "longitude": -8.977667
  },
  {
    "name": "Os Martins",
    "category": "other",
    "zone": "Amadora",
    "city": "Amadora",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.766431,
    "longitude": -9.231429,
    "ratings": [
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5,
        "review_count": 522
      },
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 31
      }
    ]
  },
  {
    "name": "Oficina dos Rissóis",
    "category": "other",
    "zone": "Porto",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "rissóis",
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 999
      },
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5,
        "review_count": 286
      }
    ],
    "editorial": {
      "pressMentions": 3
    },
    "latitude": 41.145768,
    "longitude": -8.603379
  },
  {
    "name": "Tasquinha do Butes",
    "category": "tasca",
    "zone": "Charneca da Caparica",
    "city": "Almada",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 8.6,
        "max_score": 5,
        "review_count": 471
      }
    ],
    "editorial": {
      "pressMentions": 1
    },
    "latitude": 38.629095,
    "longitude": -9.195595
  },
  {
    "name": "Marisqueira do Samouco",
    "category": "marisqueira",
    "zone": "Samouco",
    "city": "Alcochete",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "mariscos",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.2,
        "max_score": 5,
        "review_count": 166
      }
    ],
    "latitude": 38.720985,
    "longitude": -9.004023
  },
  {
    "name": "Restaurante Tia Alice",
    "category": "other",
    "zone": "Negrais",
    "city": "Sintra",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "leitão",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.8,
        "max_score": 5,
        "review_count": 329
      }
    ],
    "latitude": 38.879125,
    "longitude": -9.277411
  },
  {
    "name": "Restaurante Ti Silvina",
    "category": "other",
    "zone": "Alcácer do Sal",
    "city": "Alcácer do Sal",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7,
        "max_score": 5,
        "review_count": 36
      }
    ],
    "latitude": 38.357834,
    "longitude": -8.513782
  },
  {
    "name": "Pérola da Mourisca",
    "category": "other",
    "zone": "Mourisca",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 3100
      },
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5,
        "review_count": 754
      }
    ],
    "latitude": 38.531689,
    "longitude": -8.812077
  },
  {
    "name": "Constantino (Benfica do Ribatejo)",
    "category": "other",
    "zone": "Benfica do Ribatejo",
    "city": "Almeirim",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7,
        "max_score": 5,
        "review_count": 75
      }
    ],
    "latitude": 39.14399,
    "longitude": -8.685842
  },
  {
    "name": "Bugalho",
    "category": "other",
    "zone": "Guimarães",
    "city": "Guimarães",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 128
      },
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 45
      }
    ],
    "latitude": 41.441691,
    "longitude": -8.301592
  },
  {
    "name": "Canalha Comporta",
    "category": "other",
    "zone": "Comporta",
    "city": "Alcácer do Sal",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.372974,
    "longitude": -8.51227,
    "ratings": [
      {
        "source": "thefork",
        "score": 9,
        "max_score": 10,
        "review_count": 29
      }
    ]
  },
  {
    "name": "O Farol",
    "category": "other",
    "zone": "Arrábida",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.476557,
    "longitude": -8.984334,
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 1652
      },
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5,
        "review_count": 392
      }
    ]
  },
  {
    "name": "Zé Manel dos Ossos",
    "category": "other",
    "zone": "Coimbra",
    "city": "Coimbra",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 40.207848,
    "longitude": -8.430145,
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 3230
      },
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5,
        "review_count": 2152
      }
    ]
  },
  {
    "name": "Pear",
    "category": "other",
    "zone": "Faro",
    "city": "Faro",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 37.016294,
    "longitude": -7.935182,
    "editorial": {
      "inMichelinGuide": true,
      "pressMentions": 1
    }
  },
  {
    "name": "Capa Negra",
    "category": "other",
    "zone": "Porto",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "francesinha",
    "latitude": 41.192877,
    "longitude": -8.385481,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.2,
        "max_score": 5,
        "review_count": 281
      }
    ]
  },
  {
    "name": "Parea",
    "category": "other",
    "zone": "Oeiras",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.703805,
    "longitude": -9.284998,
    "ratings": [
      {
        "source": "thefork",
        "score": 9.3,
        "max_score": 10,
        "review_count": 414
      }
    ]
  },
  {
    "name": "Tasca do Isaías",
    "category": "tasca",
    "zone": "Sesimbra",
    "city": "Sesimbra",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 2891
      },
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 949
      }
    ],
    "latitude": 38.443693,
    "longitude": -9.099627
  },
  {
    "name": "Costa Nossa",
    "category": "other",
    "zone": "Sesimbra",
    "city": "Sesimbra",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.443693,
    "longitude": -9.099627,
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 138
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 491
      },
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10,
        "review_count": 156
      }
    ]
  },
  {
    "name": "O Rastilho",
    "category": "other",
    "zone": "Barcarena",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.731569,
    "longitude": -9.278091,
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 328
      }
    ],
    "editorial": {
      "timeOut": true
    }
  },
  {
    "name": "Tia Rosa",
    "category": "other",
    "zone": "Melides",
    "city": "Grândola",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.181259,
    "longitude": -8.728654,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5,
        "review_count": 455
      }
    ]
  },
  {
    "name": "Alcides",
    "category": "other",
    "zone": "Ponta Delgada, São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 8.6,
        "max_score": 5,
        "review_count": 1508
      },
      {
        "source": "tripadvisor",
        "score": 7.8,
        "max_score": 5,
        "review_count": 1014
      }
    ],
    "editorial": {
      "timeOut": true,
      "pressMentions": 1
    },
    "latitude": 37.741041,
    "longitude": -25.668724
  },
  {
    "name": "Bom Pesqueiro",
    "category": "other",
    "zone": "Ponta Delgada, São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 780
      },
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 187
      }
    ],
    "latitude": 37.808557,
    "longitude": -25.473137
  },
  {
    "name": "Quinta dos Sabores",
    "category": "other",
    "zone": "Rabo de Peixe, São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "dinner",
    "latitude": 37.791754,
    "longitude": -25.583379,
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5,
        "review_count": 607
      }
    ]
  },
  {
    "name": "Galego",
    "category": "other",
    "zone": "São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 1200
      }
    ],
    "latitude": 37.808557,
    "longitude": -25.473137
  },
  {
    "name": "Casa de Pasto o Amaral",
    "category": "other",
    "zone": "São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 37.82294,
    "longitude": -25.431877,
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 250
      }
    ]
  },
  {
    "name": "Gastrónomo",
    "category": "other",
    "zone": "São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 37.7427,
    "longitude": -25.65391,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 2740
      }
    ]
  },
  {
    "name": "Otaka",
    "category": "other",
    "zone": "São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "Japanese/Peruvian",
    "latitude": 37.740452,
    "longitude": -25.668436,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 602
      }
    ]
  },
  {
    "name": "Abel",
    "category": "other",
    "zone": "São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 37.808557,
    "longitude": -25.473137,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 468
      }
    ]
  },
  {
    "name": "Aliança",
    "category": "other",
    "zone": "São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.2,
        "max_score": 5,
        "review_count": 506
      }
    ],
    "latitude": 37.739052,
    "longitude": -25.669519
  },
  {
    "name": "Bar Caloura",
    "category": "other",
    "zone": "Caloura, São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "lapas",
    "latitude": 37.714127,
    "longitude": -25.515567,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5,
        "review_count": 2898
      }
    ]
  },
  {
    "name": "Saca Rolhas",
    "category": "other",
    "zone": "São Miguel",
    "city": "Azores",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 37.808557,
    "longitude": -25.473137,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 1215
      }
    ]
  },
  {
    "name": "Tua Madre",
    "category": "other",
    "zone": "Évora",
    "city": "Évora",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.570297,
    "longitude": -7.90822,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 129
      }
    ]
  },
  {
    "name": "Floresta (Caxias)",
    "category": "other",
    "zone": "Caxias",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.701419,
    "longitude": -9.293052
  },
  {
    "name": "Rampa do Pragal",
    "category": "other",
    "zone": "Pragal",
    "city": "Almada",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.674968,
    "longitude": -9.171392,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.6,
        "max_score": 5,
        "review_count": 51
      }
    ]
  },
  {
    "name": "Austa",
    "category": "other",
    "zone": "Algarve",
    "city": "Algarve",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 37.244922,
    "longitude": -8.195956,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.6,
        "max_score": 5,
        "review_count": 230
      }
    ],
    "editorial": {
      "inMichelinGuide": true,
      "pressMentions": 1
    }
  },
  {
    "name": "Mezé",
    "category": "other",
    "zone": "Setúbal",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.524178,
    "longitude": -8.893234,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.4,
        "max_score": 5,
        "review_count": 43
      }
    ]
  },
  {
    "name": "Muchacho",
    "category": "other",
    "zone": "Barcarena",
    "city": "Oeiras",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.6,
        "max_score": 5,
        "review_count": 78
      }
    ],
    "latitude": 38.731569,
    "longitude": -9.278091
  },
  {
    "name": "Taberna da Maré",
    "category": "tasca",
    "zone": "Portimão",
    "city": "Portimão",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 37.140142,
    "longitude": -8.532894,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 880
      }
    ]
  },
  {
    "name": "St. John",
    "category": "other",
    "zone": "London",
    "city": "London",
    "region": "abroad",
    "country": "UK",
    "editorial": {
      "michelinStars": 1,
      "inMichelinGuide": true,
      "timeOut": true,
      "best101": true
    },
    "latitude": 51.520481,
    "longitude": -0.101275,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 1258
      },
      {
        "source": "opentable",
        "score": 9.4,
        "max_score": 5,
        "review_count": 4531
      }
    ]
  },
  {
    "name": "Feito no Zambujal",
    "category": "other",
    "zone": "Zambujal",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 39.662165,
    "longitude": -8.135352,
    "editorial": {
      "pressMentions": 2
    }
  },
  {
    "name": "Restaurante Garrafeira Veneza",
    "category": "other",
    "zone": "Algarve",
    "city": "Algarve",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "galinha cerejada",
    "latitude": 37.244922,
    "longitude": -8.195956,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 654
      }
    ]
  },
  {
    "name": "Tasca do Celso",
    "category": "tasca",
    "zone": "Vila Nova de Milfontes",
    "city": "Odemira",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 37.724455,
    "longitude": -8.783408,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.6,
        "max_score": 5,
        "review_count": 2869
      },
      {
        "source": "thefork",
        "score": 9.6,
        "max_score": 10,
        "review_count": 1127
      }
    ]
  },
  {
    "name": "Lamelas",
    "category": "other",
    "zone": "Porto Covo",
    "city": "Sines",
    "region": "portugal-other",
    "country": "Portugal",
    "dish_notes": "arroz de peixe",
    "editorial": {
      "inMichelinGuide": true,
      "repsolSoles": 1,
      "pressMentions": 1
    },
    "latitude": 37.850208,
    "longitude": -8.792274,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 7.6,
        "max_score": 5,
        "review_count": 243
      }
    ]
  },
  {
    "name": "Restaurante Sul",
    "category": "other",
    "zone": "Burgau",
    "city": "Vila do Bispo",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5,
        "review_count": 287
      }
    ],
    "latitude": 37.073294,
    "longitude": -8.774516
  },
  {
    "name": "Trafaria na Brasa",
    "category": "other",
    "zone": "Trafaria",
    "city": "Almada",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.672083,
    "longitude": -9.233444
  },
  {
    "name": "Soce",
    "category": "other",
    "zone": "Setúbal",
    "city": "Setúbal",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5,
        "review_count": 59
      }
    ],
    "latitude": 38.524377,
    "longitude": -8.877935
  },
  {
    "name": "As Colunas",
    "category": "other",
    "zone": "Amadora",
    "city": "Amadora",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.758959,
    "longitude": -9.236523,
    "ratings": [
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5
      },
      {
        "source": "thefork",
        "score": 9,
        "max_score": 10,
        "review_count": 273
      }
    ]
  },
  {
    "name": "Sala do Chef",
    "category": "other",
    "zone": "Montijo",
    "city": "Montijo",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 38.706085,
    "longitude": -8.974637
  },
  {
    "name": "Casa do Lavrador",
    "category": "other",
    "zone": "Baião",
    "city": "Baião",
    "region": "portugal-other",
    "country": "Portugal",
    "latitude": 41.161631,
    "longitude": -8.035544,
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9,
        "max_score": 5,
        "review_count": 39
      }
    ]
  },
  {
    "name": "Courage Bistro",
    "category": "other",
    "zone": "Picoas",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.6,
        "max_score": 5
      }
    ],
    "price_range": "€€",
    "latitude": 38.732689,
    "longitude": -9.148542
  },
  {
    "name": "Meet by Franguia",
    "category": "other",
    "zone": "Massamá",
    "city": "Queluz",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 8.8,
        "max_score": 5,
        "review_count": 77
      }
    ],
    "price_range": "€€",
    "latitude": 38.7522678,
    "longitude": -9.2774335
  },
  {
    "name": "Chico Elias",
    "category": "tasca",
    "zone": "Tomar",
    "city": "Tomar",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5,
        "review_count": 334
      },
      {
        "source": "tripadvisor",
        "score": 8.4,
        "max_score": 5,
        "review_count": 174
      }
    ],
    "latitude": 39.5953832,
    "longitude": -8.421456
  },
  {
    "name": "Pigmeu",
    "category": "other",
    "zone": "Campo de Ourique",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.2,
        "max_score": 5,
        "review_count": 1596
      }
    ],
    "latitude": 38.719897,
    "longitude": -9.1647741,
    "editorial": {
      "inMichelinGuide": true
    },
    "price_range": "€€€"
  },
  {
    "name": "Vela Latina",
    "category": "other",
    "zone": "Belém",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.6928586,
    "longitude": -9.2133215,
    "price_range": "€€€"
  },
  {
    "name": "Holy",
    "category": "other",
    "zone": "Baixa",
    "city": "Porto",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.8,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 9.6,
        "max_score": 5,
        "review_count": 219
      }
    ],
    "price_range": "€€",
    "latitude": 41.147861,
    "longitude": -8.612021
  },
  {
    "name": "Delícia de Moscavide",
    "category": "marisqueira",
    "zone": "Moscavide",
    "city": "Moscavide",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9,
        "max_score": 5
      },
      {
        "source": "tripadvisor",
        "score": 8,
        "max_score": 5,
        "review_count": 37
      }
    ],
    "price_range": "€€",
    "latitude": 38.776685,
    "longitude": -9.102423
  },
  {
    "name": "Retrogusto 84",
    "category": "other",
    "zone": "Anjos",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 9.4,
        "max_score": 5
      }
    ],
    "price_range": "€€",
    "latitude": 38.723981,
    "longitude": -9.133059
  },
  {
    "name": "Rugo Pasta Fresca",
    "category": "other",
    "zone": "Alvalade",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "thefork",
        "score": 8.8,
        "max_score": 10,
        "review_count": 26
      }
    ],
    "price_range": "€€",
    "latitude": 38.7502,
    "longitude": -9.1373
  },
  {
    "name": "Lupita Pizzaria",
    "category": "other",
    "zone": "Alvalade",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "google",
        "score": 8.8,
        "max_score": 5,
        "review_count": 293
      }
    ],
    "price_range": "€€",
    "latitude": 38.7538658,
    "longitude": -9.1411036
  },
  {
    "name": "Hink's Deli",
    "category": "other",
    "zone": "Campo de Ourique",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [],
    "price_range": "€€",
    "latitude": 38.7177842,
    "longitude": -9.1623734
  },
  {
    "name": "Casa das Enguias",
    "category": "tasca",
    "zone": "Sarilhos Grandes",
    "city": "Montijo",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.6841802,
    "longitude": -8.9527497,
    "price_range": "€€"
  },
  {
    "name": "Asaki",
    "category": "other",
    "zone": "Carnaxide",
    "city": "Carnaxide",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.725531,
    "longitude": -9.246316
  },
  {
    "name": "Takumi Concept Sushi",
    "category": "other",
    "zone": "Cascais",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 10,
        "max_score": 5,
        "review_count": 2
      },
      {
        "source": "thefork",
        "score": 9.4,
        "max_score": 10
      }
    ],
    "price_range": "€€",
    "latitude": 38.6977649,
    "longitude": -9.4206709
  },
  {
    "name": "Izakaya",
    "category": "other",
    "zone": "Cascais",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.6979305,
    "longitude": -9.4219182,
    "editorial": {
      "inMichelinGuide": true
    },
    "price_range": "€€€"
  },
  {
    "name": "Confraria Sushi",
    "category": "other",
    "zone": "Cascais",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.6950344,
    "longitude": -9.4204822,
    "price_range": "€€"
  },
  {
    "name": "Sushi Toro",
    "category": "other",
    "zone": "Estoril",
    "city": "Estoril",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 9.8,
        "max_score": 5,
        "review_count": 79
      }
    ],
    "latitude": 38.7060581,
    "longitude": -9.3989579,
    "price_range": "€€"
  },
  {
    "name": "Saiko",
    "category": "other",
    "zone": "Estoril",
    "city": "Estoril",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.7051936,
    "longitude": -9.3972133,
    "price_range": "€€€"
  },
  {
    "name": "Garrincha",
    "category": "other",
    "zone": "Penha de França",
    "city": "Lisbon",
    "region": "lisbon-city",
    "country": "Portugal",
    "ratings": [
      {
        "source": "tripadvisor",
        "score": 8.2,
        "max_score": 5,
        "review_count": 30
      }
    ],
    "latitude": 38.7324313,
    "longitude": -9.1309466
  },
  {
    "name": "Sushissimo",
    "category": "other",
    "zone": "Cascais",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.698617,
    "longitude": -9.421369
  },
  {
    "name": "Fuji Guia",
    "category": "other",
    "zone": "Cascais",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.696873,
    "longitude": -9.440133
  },
  {
    "name": "Sushi del Mar",
    "category": "other",
    "zone": "Cascais",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.702337,
    "longitude": -9.42161
  },
  {
    "name": "Sushi em tua casa?",
    "category": "other",
    "zone": "Alcabideche",
    "city": "Alcabideche",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.73084,
    "longitude": -9.40883
  },
  {
    "name": "Yakuza by Olivier",
    "category": "other",
    "zone": "Quinta da Marinha",
    "city": "Cascais",
    "region": "portugal-other",
    "country": "Portugal",
    "ratings": [],
    "latitude": 38.7101349,
    "longitude": -9.4606655
  }
];
