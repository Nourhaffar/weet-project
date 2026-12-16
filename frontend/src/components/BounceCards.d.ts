import type { CSSProperties, ComponentType } from 'react';

export type BounceCardImage = string | { src: string; alt?: string };

export interface BounceCardsProps {
  images?: BounceCardImage[];
  className?: string;
  style?: CSSProperties;
  containerWidth?: number;
  containerHeight?: number;
  cardSize?: number;
  spread?: number;
  rotation?: number;
  arc?: number;
  animationDelay?: number;
  animationStagger?: number;
  bounciness?: number;
  enableHover?: boolean;
  pushDistance?: number;
  hoverScale?: number;
  borderWidth?: number;
  borderColor?: string;
  radius?: number;
  shadow?: boolean;
  transformStyles?: string[];
  onCardClick?: (index: number) => void;
}

export declare const BounceCards: ComponentType<BounceCardsProps>;

export default BounceCards;
