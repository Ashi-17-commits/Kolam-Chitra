import type { Kolam } from './types';
import { placeholderImages } from './placeholder-images.json';

const kolamImages = {
  '1': placeholderImages.find(p => p.id === 'kolam-1')!,
  '2': placeholderImages.find(p => p.id === 'kolam-2')!,
  '3': placeholderImages.find(p => p.id === 'kolam-3')!,
  '4': placeholderImages.find(p => p.id === 'kolam-4')!,
};

export const kolams: Kolam[] = [
  {
    id: 'simple-flower',
    name: 'Simple Flower',
    story: 'This basic Kolam, often one of the first taught to beginners, represents happiness and new beginnings. Its four-petal design is a tribute to the four directions and the balance of nature.',
    geometry: {
      description: 'Built on a 2x2 dot grid, this design uses 90-degree rotational symmetry around the center point. Each loop is a perfect arc, demonstrating simple geometric curves.',
      symmetry: ['vertical', 'horizontal', 'point'],
    },
    image: kolamImages['1'],
    svgPath: 'M 100 250 C 0 150, 100 0, 250 0 C 400 0, 500 150, 400 250 C 500 350, 400 500, 250 500 C 100 500, 0 350, 100 250 Z',
    practiceSvgPath: 'M 100 250 C 0 150, 100 0, 250 0 C 400 0, 500 150, 400 250 C 500 350, 400 500, 250 500 C 100 500, 0 350, 100 250 Z',
    viewBox: '0 0 500 500',
  },
  {
    id: 'star-of-creation',
    name: 'Star of Creation',
    story: 'The six-pointed star, or Shatkona, is a powerful symbol in Hindu philosophy, representing the union of masculine and feminine energies. This Kolam is drawn during festivals to invoke divine harmony.',
    geometry: {
      description: 'This design features two interlocking equilateral triangles. It possesses six-fold reflection symmetry and six-fold rotational symmetry, making it a highly balanced and stable pattern.',
      symmetry: ['vertical', 'horizontal', 'diagonal-right', 'diagonal-left'],
    },
    image: kolamImages['2'],
    svgPath: 'M 250 50 L 450 400 L 50 400 Z M 250 450 L 50 100 L 450 100 Z',
    practiceSvgPath: 'M 250 50 L 450 400 L 50 400 Z M 250 450 L 50 100 L 450 100 Z',
    viewBox: '0 0 500 500',
  },
  {
    id: 'twin-fish',
    name: 'Twin Fish',
    story: 'The fish (Meen) is a symbol of abundance and good fortune. This twin-fish Kolam is often drawn to welcome prosperity into the home and is associated with the deity Vishnu in his Matsya avatar.',
    geometry: {
      description: 'This Kolam is constructed using reflectional symmetry across the vertical axis. Each fish is composed of a series of connected arcs and loops, a common technique in line-based Kolam.',
      symmetry: ['vertical'],
    },
    image: kolamImages['3'],
    svgPath: 'M 250 100 C 100 150, 100 350, 250 400 C 150 300, 150 200, 250 100 Z M 250 100 C 400 150, 400 350, 250 400 C 350 300, 350 200, 250 100 Z',
    practiceSvgPath: 'M 250 100 C 100 150, 100 350, 250 400 C 150 300, 150 200, 250 100 Z M 250 100 C 400 150, 400 350, 250 400 C 350 300, 350 200, 250 100 Z',
    viewBox: '0 0 500 500',
  },
  {
    id: 'endless-knot',
    name: 'Endless Knot',
    story: 'This single, unbroken line represents the interconnectedness of all things and the cyclical nature of life. It is a meditative pattern, reminding the artist of the endless flow of energy in the universe.',
    geometry: {
      description: 'A classic example of a single-line Kolam. The entire design is drawn without lifting the hand. It exhibits point symmetry, where rotating the design 180 degrees results in the same image.',
      symmetry: ['point'],
    },
    image: kolamImages['4'],
    svgPath: 'M 100 100 C 100 400, 400 400, 400 100 C 400 -200, -200 -200, 100 100 Z',
    practiceSvgPath: 'M 100 100 C 100 400, 400 400, 400 100 C 400 -200, -200 -200, 100 100 Z',
    viewBox: '0 0 500 500',
  },
];
