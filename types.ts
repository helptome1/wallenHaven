export enum Page {
  HOME = 'HOME',
  CATEGORIES = 'CATEGORIES',
  SETTINGS = 'SETTINGS'
}

export interface Wallpaper {
  id: string;
  url: string;
  title: string;
  views: string;
}

export interface Category {
  id: string;
  name: string;
  count: number;
  coverUrl: string;
}

export interface IconProps {
  className?: string;
  size?: number;
  color?: string;
  onClick?: () => void;
}