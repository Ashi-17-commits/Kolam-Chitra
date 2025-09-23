export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type KolamSymmetry = 'vertical' | 'horizontal' | 'diagonal-right' | 'diagonal-left' | 'point';

export interface Kolam {
  id: string;
  name: string;
  story: string;
  geometry: {
    description: string;
    symmetry: KolamSymmetry[];
  };
  image: ImagePlaceholder;
  svgPath: string;
  practiceSvgPath: string;
  viewBox: string;
}
