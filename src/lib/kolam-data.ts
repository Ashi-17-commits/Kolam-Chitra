import type { Kolam } from './types';
import { placeholderImages } from './placeholder-images.json';

const kolamImages = {
  '1': placeholderImages.find(p => p.id === 'kolam-1')!,
  '2': placeholderImages.find(p => p.id === 'kolam-2')!,
  '3': placeholderImages.find(p => p.id === 'kolam-3')!,
  '4': placeholderImages.find(p => p.id === 'kolam-4')!,
  '5': placeholderImages.find(p => p.id === 'kolam-5')!,
  '6': placeholderImages.find(p => p.id === 'kolam-6')!,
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
    id: 'star-of-creation',
    name: 'Star of Creation',
    story: 'The six-pointed star, or Shatkona, is a powerful symbol in Hindu philosophy, representing the union of masculine and feminine energies. This Kolam is drawn during festivals to invoke divine harmony.',
    complexity: 'simple',
    image: kolamImages['2'],
  },
  {
    id: 'twin-fish',
    name: 'Twin Fish',
    story: 'The fish (Meen) is a symbol of abundance and good fortune. This twin-fish Kolam is often drawn to welcome prosperity into the home and is associated with the deity Vishnu in his Matsya avatar.',
    complexity: 'intermediate',
    image: kolamImages['3'],
  },
  {
    id: 'endless-knot',
    name: 'Endless Knot',
    story: 'This single, unbroken line represents the interconnectedness of all things and the cyclical nature of life. It is a meditative pattern, reminding the artist of the endless flow of energy in the universe.',
    complexity: 'intermediate',
    image: kolamImages['4'],
  },
  {
    id: 'lotus-mandala',
    name: 'Lotus Mandala',
    story: 'The lotus is a sacred symbol of purity, enlightenment, and rebirth. This intricate mandala form is often used in meditation practices to focus the mind and represents spiritual awakening.',
    complexity: 'advanced',
    image: kolamImages['5'],
  },
  {
    id: 'peacock-dance',
    name: 'Peacock Dance',
    story: 'The peacock is the national bird of India and is associated with grace, beauty, and royalty. This dynamic Kolam captures the essence of a peacock displaying its magnificent feathers.',
    complexity: 'advanced',
    image: kolamImages['6'],
  },
];
