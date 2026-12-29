import type { Product } from '@/types/product'

export const products: Product[] = [
  {
    id: 1,
    slug: 'camera-instantanea-retro-pop',
    name: 'Câmera Instantânea Retrô Pop',
    description:
      'Registre momentos especiais com esta câmera instantânea de inspiração vintage. O design azul-turquesa ganha destaque com detalhes em coral e um anel amarelo ao redor da lente.',
    price: 449.9,
    image: '/images/product-1.webp',
    category: 'Fotografia',
    available: true,
  },
  {
    id: 2,
    slug: 'headphone-over-ear-vintage-terracota',
    name: 'Headphone Over-Ear Vintage Terracota',
    description:
      'Um headphone over-ear que combina inspiração vintage e visual contemporâneo. O acabamento terracota, as almofadas creme e os detalhes metálicos dão personalidade ao design',
    price: 329.9,
    image: '/images/product-2.webp',
    category: 'Áudio',
    available: true,
  },
  {
    id: 3,
    slug: 'telefone-de-disco-classico-coral',
    name: 'Telefone de Disco Clássico Coral',
    description:
      'Inspirado nos telefones dos anos 70, este modelo combina discador rotativo funcional, cabo espiralado e acabamento brilhante em coral. Uma peça que traz personalidade vintage para o ambiente.',
    price: 219.9,
    image: '/images/product-3.webp',
    category: 'Decoração',
    available: true,
  },
  {
    id: 4,
    slug: 'console-portatil-retro-pixel',
    name: 'Console Portátil Retrô Pixel',
    description:
      'Console portátil de videogame com design inspirado nos clássicos, corpo azul-turquesa, detalhes em amarelo e laranja, direcional digital e botões coloridos.',
    price: 279.9,
    image: '/images/product-4.webp',
    category: 'Games',
    available: true,
  },
  {
    id: 5,
    slug: 'radio-portatil-am-fm-vintage-azul',
    name: 'Rádio Portátil AM/FM Vintage Azul',
    description:
      'Reviva o charme do rádio clássico com este modelo portátil de sintonia analógica AM/FM. A alça retrátil metálica, a antena telescópica e a combinação de azul-turquesa com creme completam o visual vintage.',
    price: 259.9,
    image: '/images/product-5.webp',
    category: 'Áudio',
    available: true,
  },
  {
    id: 6,
    slug: 'walkman-portatil-vintage-azul-laranja',
    name: 'Walkman Portátil Vintage Azul e Laranja',
    description:
      'Reviva a nostalgia dos anos 80 e 90 com este toca-fitas portátil de estilo retrô. Com acabamento em azul vibrante e detalhes em laranja, visor frontal para fita cassete, controles analógicos na parte superior e fones de ouvido com almofadas laranjas, é a combinação perfeita entre personalidade e nostalgia.',
    price: 259.9,
    image: '/images/product-6.webp',
    category: 'Áudio',
    available: false,
  },
]
