import { Sticker, Student } from './types';
import { customStudents, customStickers, customLastUpdated } from './customDefaultData';

import joaoPhoto from './assets/images/joao-default.png';
import willyanPhoto from './assets/images/willyan-default.png';
import mariaPhoto from './assets/images/maria-isabelly-default.png';
import paulaPhoto from './assets/images/paula-default.png';
import perolaPhoto from './assets/images/perola-default.png';
import rayssaPhoto from './assets/images/rayssa-default.png';
import rhillariPhoto from './assets/images/rhillari-default.png';
import stickerAdrianaPhoto from './assets/images/sticker-adriana.png';
import stickerAssiduoPhoto from './assets/images/sticker-assiduo.png';
import stickerCraqueLeituraPhoto from './assets/images/sticker-craque-leitura.png';
import stickerCr7Photo from './assets/images/sticker-cr7.png';
import stickerEdilainePhoto from './assets/images/sticker-edilaine.png';
import stickerEndrickPhoto from './assets/images/sticker-endrick.png';
import stickerFifaLogoPhoto from './assets/images/sticker-fifa-logo.png';
import stickerJoaoPhoto from './assets/images/sticker-joao.png';
import stickerMariaPhoto from './assets/images/sticker-maria-isabelly.png';
import stickerMbappePhoto from './assets/images/sticker-mbappe.png';
import stickerMessiPhoto from './assets/images/sticker-messi.png';
import stickerNeymarPhoto from './assets/images/sticker-neymar.png';
import stickerPaulaPhoto from './assets/images/sticker-paula.png';
import stickerPerolaPhoto from './assets/images/sticker-perola.png';
import stickerRayssaPhoto from './assets/images/sticker-rayssa.png';
import stickerRhillariPhoto from './assets/images/sticker-rhillari.png';
import stickerVandaPhoto from './assets/images/sticker-vanda.png';
import stickerViniJrPhoto from './assets/images/sticker-vini-jr.png';
import stickerWillyanPhoto from './assets/images/sticker-willyan.png';

const defaultStickers: Sticker[] = [
  // ROW 1: Teachers & João
  {
    id: 'adriana',
    name: 'Adriana',
    category: 'teachers',
    number: '01',
    avatarKey: 'adriana',
    customImage: stickerAdrianaPhoto,
    badgeText: 'PROFESSORA',
    description: 'Nossa querida pró!'
  },
  {
    id: 'vanda',
    name: 'Vanda',
    category: 'teachers',
    number: '02',
    avatarKey: 'vanda',
    customImage: stickerVandaPhoto,
    badgeText: 'PROFESSORA',
    description: 'Nossa mestre dedicada!'
  },
  {
    id: 'edilaine',
    name: 'Edilaine',
    category: 'teachers',
    number: '03',
    avatarKey: 'edilaine',
    customImage: stickerEdilainePhoto,
    badgeText: 'PROFESSORA',
    description: 'Sempre apoiando os estudos!'
  },
  {
    id: 'rayssa',
    name: 'Rayssa',
    category: 'students',
    number: '04',
    avatarKey: 'rayssa',
    customImage: stickerRayssaPhoto,
    badgeText: 'ALUNA',
    description: 'Estudiosa e dedicada às aulas!'
  },
  {
    id: 'joao',
    name: 'João',
    category: 'students',
    number: '05',
    avatarKey: 'joao',
    customImage: stickerJoaoPhoto,
    badgeText: 'ALUNO',
    description: 'Craque nota 10 da turma!'
  },

  // ROW 2: Rest of Students
  {
    id: 'paula',
    name: 'Paula',
    category: 'students',
    number: '06',
    avatarKey: 'paula',
    customImage: stickerPaulaPhoto,
    badgeText: 'ALUNA',
    description: 'Estrela brilhante da sala!'
  },
  {
    id: 'perola',
    name: 'Pérola',
    category: 'students',
    number: '07',
    avatarKey: 'perola',
    customImage: stickerPerolaPhoto,
    badgeText: 'ALUNA',
    description: 'Joia preciosa da nossa turma!'
  },
  {
    id: 'rhillary',
    name: 'Rhillari',
    category: 'students',
    number: '08',
    avatarKey: 'rhillary',
    customImage: stickerRhillariPhoto,
    badgeText: 'ALUNA',
    description: 'Irradia alegria por onde passa!'
  },
  {
    id: 'willyan',
    name: 'Willyan',
    category: 'students',
    number: '09',
    avatarKey: 'willyan',
    customImage: stickerWillyanPhoto,
    badgeText: 'ALUNO',
    description: 'Grande amigo e super focado!'
  },
  {
    id: 'maria_isabelly',
    name: 'Maria Isabelly',
    category: 'students',
    number: '10',
    avatarKey: 'maria_isabelly',
    customImage: stickerMariaPhoto,
    badgeText: 'ALUNA',
    description: 'Sábia, atenta e super dedicada!'
  },

  // ROW 3: Specials
  {
    id: 'craque_leitura',
    name: 'Craque da Leitura',
    category: 'specials',
    number: '11',
    avatarKey: 'craque_leitura',
    customImage: stickerCraqueLeituraPhoto,
    badgeText: 'CONQUISTA',
    description: 'Para quem adora viajar nos mundos dos livros!'
  },
  {
    id: 'assiduo',
    name: 'Assíduo',
    category: 'specials',
    number: '12',
    avatarKey: 'assiduo',
    customImage: stickerAssiduoPhoto,
    badgeText: 'CONQUISTA',
    description: 'Presença garantida e pontualidade exemplar!'
  },
  {
    id: 'fifa_logo',
    name: 'FIFA 2026',
    category: 'specials',
    number: '13',
    avatarKey: 'fifa_logo',
    customImage: stickerFifaLogoPhoto,
    badgeText: 'TAÇA COPA',
    description: 'O emblema oficial da competição!'
  },
  {
    id: 'endrick',
    name: 'Endrick',
    category: 'stars',
    number: '14',
    avatarKey: 'endrick',
    customImage: stickerEndrickPhoto,
    badgeText: 'ESTRELA',
    description: 'O jovem craque da nossa Seleção!'
  },
  {
    id: 'vini_jr',
    name: 'Vini Jr.',
    category: 'stars',
    number: '15',
    avatarKey: 'vini_jr',
    customImage: stickerViniJrPhoto,
    badgeText: 'ESTRELA',
    description: 'Alegria, ousadia e drible bonito!'
  },

  // ROW 4: Star Players
  {
    id: 'neymar',
    name: 'Neymar Jr',
    category: 'stars',
    number: '16',
    avatarKey: 'neymar',
    customImage: stickerNeymarPhoto,
    badgeText: 'ESTRELA',
    description: 'Habilidade de gênio nos gramados!'
  },
  {
    id: 'mbappe',
    name: 'Mbappé',
    category: 'stars',
    number: '17',
    avatarKey: 'mbappe',
    customImage: stickerMbappePhoto,
    badgeText: 'ESTRELA',
    description: 'Velocidade e finalização incrível!'
  },
  {
    id: 'cr7',
    name: 'C. Ronaldo',
    category: 'stars',
    number: '18',
    avatarKey: 'cr7',
    customImage: stickerCr7Photo,
    badgeText: 'ESTRELA',
    description: 'Foco, determinação e muitos gols!'
  },
  {
    id: 'messi',
    name: 'Lionel Messi',
    category: 'stars',
    number: '19',
    avatarKey: 'messi',
    customImage: stickerMessiPhoto,
    badgeText: 'ESTRELA',
    description: 'Magia pura conduzindo a bola!'
  }
];

const createEmptyStickerState = (): Record<string, boolean> => ({});

const defaultStudents: Student[] = [
  {
    id: 's_joao',
    name: 'João',
    avatarKey: 'joao',
    customImage: joaoPhoto,
    notes: 'Ama futebol e está motivado a conseguir todas as figurinhas!',
    stickers: createEmptyStickerState()
  },
  {
    id: 's_maria_isabelly',
    name: 'Maria Isabelly',
    avatarKey: 'maria_isabelly',
    customImage: mariaPhoto,
    notes: 'Sempre lê mais livros que todo mundo!',
    stickers: createEmptyStickerState()
  },
  {
    id: 's_paula',
    name: 'Paula',
    avatarKey: 'paula',
    customImage: paulaPhoto,
    notes: 'Super sorridente, adora incentivar os amigos.',
    stickers: createEmptyStickerState()
  },
  {
    id: 's_perola',
    name: 'Pérola',
    avatarKey: 'perola',
    customImage: perolaPhoto,
    notes: 'Muito talentosa nos trabalhos de arte.',
    stickers: createEmptyStickerState()
  },
  {
    id: 's_rayssa',
    name: 'Rayssa',
    avatarKey: 'rayssa',
    customImage: rayssaPhoto,
    notes: 'Chega com energia boa e brilho especial para a turma.',
    stickers: createEmptyStickerState()
  },
  {
    id: 's_rhillary',
    name: 'Rhillari',
    avatarKey: 'rhillary',
    customImage: rhillariPhoto,
    notes: 'Excelente cooperação em sala de aula.',
    stickers: createEmptyStickerState()
  },
  {
    id: 's_willyan',
    name: 'Willyan',
    avatarKey: 'willyan',
    customImage: willyanPhoto,
    notes: 'Sempre tira boas notas nas tarefas de matemática.',
    stickers: createEmptyStickerState()
  }
];

export const initialStudents: Student[] = customStudents && customStudents.length > 0
  ? customStudents
  : defaultStudents;

export const initialStickers: Sticker[] = customStickers && customStickers.length > 0
  ? customStickers
  : defaultStickers;

export const initialLastUpdated: number = customLastUpdated || 0;
