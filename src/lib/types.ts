export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export interface Kolam {
  id: string;
  name: string;
  story: string;
  complexity: 'simple' | 'intermediate' | 'advanced';
  image: ImagePlaceholder;
}
