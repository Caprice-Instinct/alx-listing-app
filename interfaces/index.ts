// TypeScript interfaces for the ALX Listing App

export interface CardProps {
  title: string;
  description: string;
  image: string;
  price: number;
  rating?: number;
  location: string;
}

export interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  disabled?: boolean;
  className?: string;
}
