import { LucideIcon } from 'lucide-react';

export interface MenuItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  price?: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
}