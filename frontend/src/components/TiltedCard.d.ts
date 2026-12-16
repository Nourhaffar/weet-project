import type { CSSProperties, ComponentType, MouseEventHandler, ReactNode } from 'react';

export interface TiltedCardLayerProps {
  depth?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

export interface TiltedCardProps {
  imageSrc?: string;
  altText?: string;
  children?: ReactNode;
  captionText?: string;
  showTooltip?: boolean;
  overlayContent?: ReactNode;
  displayOverlayContent?: boolean;
  overlayDepth?: number;
  backContent?: ReactNode;
  flipOnClick?: boolean;
  flipped?: boolean;
  onFlip?: (flipped: boolean) => void;
  onClick?: MouseEventHandler<HTMLElement>;
  containerWidth?: number | string;
  containerHeight?: number | string;
  imageWidth?: number | string;
  imageHeight?: number | string;
  rotateAmplitude?: number;
  scaleOnHover?: number;
  perspective?: number | string;
  radius?: number | string;
  smoothness?: number;
  glare?: number;
  glareColor?: string;
  shadow?: number;
  parallax?: number;
  axis?: 'both' | 'horizontal' | 'vertical';
  reverse?: boolean;
  trackWindow?: boolean;
  floating?: boolean;
  gyroscope?: boolean;
  intro?: boolean;
  introDelay?: number;
  className?: string;
  style?: CSSProperties;
}

export declare const TiltedCardLayer: ComponentType<TiltedCardLayerProps>;
export declare const TiltedCard: ComponentType<TiltedCardProps>;

export default TiltedCard;
