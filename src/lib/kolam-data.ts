import type { Kolam } from './types';
import { placeholderImages } from './placeholder-images.json';

const kolamImages = {
  '1': placeholderImages.find(p => p.id === 'kolam-1')!,
  '3': placeholderImages.find(p => p.id === 'kolam-3')!,
  '5': placeholderImages.find(p => p.id === 'kolam-5')!,
};

export const kolams: Kolam[] = [
  {
    id: 'simple-flower',
    name: 'Simple Flower',
    story: 'This basic Kolam, often one of the first taught to beginners, represents happiness and new beginnings. Its four-petal design is a tribute to the four directions and the balance of nature.',
    complexity: 'simple',
    image: kolamImages['1'],
  },
  {
    id: 'twin-fish',
    name: 'Twin Fish',
    story: 'The fish (Meen) is a symbol of abundance and good fortune. This twin-fish Kolam is often drawn to welcome prosperity into the home and is associated with the deity Vishnu in his Matsya avatar.',
    complexity: 'intermediate',
    image: kolamImages['3'],
  },
    {
    id: 'lotus-mandala',
    name: 'Lotus Mandala',
    story: 'The lotus flower, a symbol of purity, enlightenment, and rebirth, is a central motif in this intricate design. This Kolam is often drawn during spiritual ceremonies to create a sacred space.',
    complexity: 'advanced',
    image: kolamImages['5'],
  },
];
