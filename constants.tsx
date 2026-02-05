import React from 'react';
import { MenuCategory } from './types';
import { 
  Sandwich, 
  UtensilsCrossed, 
  Coffee, 
  Croissant,
  Drumstick,
  PlusCircle
} from 'lucide-react';

export const MENU_DATA: MenuCategory[] = [
  {
    id: 'rotis',
    title: 'RÔTIS',
    icon: <Drumstick className="w-6 h-6" />,
    items: [
      { id: 'r1', name: 'Rôti sec', price: 16 },
      { id: 'r2', name: 'Rôti + garniture', price: 19 },
      { id: 'r3', name: '1/2 rôti avec garniture', price: 12 },
      { id: 'r4', name: '1/2 rôti sec', price: 9 },
      { id: 'r5', name: '1/4 rôti avec garniture', price: 8 },
      { id: 'r6', name: '1/4 rôti sec', price: 5 },
    ],
  },
  {
    id: 'plats',
    title: 'PLATS',
    icon: <UtensilsCrossed className="w-6 h-6" />,
    items: [
      { id: 'p1', name: 'Plat tunisien', price: 6.5 },
      { id: 'p2', name: 'Plat escalope', price: 8.5 },
      { id: 'p3', name: 'Plat kafteji', price: 5.5 },
    ],
  },
  {
    id: 'sandwichs',
    title: 'SANDWICHS',
    icon: <Sandwich className="w-6 h-6" />,
    items: [
      { id: 's1', name: 'Sandwich thon', price: 4.5 },
      { id: 's2', name: 'Sandwich kafteji', price: 4 },
      { id: 's3', name: 'Sandwich escalope', price: 7 },
      { id: 's4', name: 'Sandwich salami bœuf', price: 3 },
      { id: 's5', name: 'Sandwich fromage', price: 4 },
    ],
  },
  {
    id: 'supplements',
    title: 'SUPPLÉMENTS',
    icon: <PlusCircle className="w-6 h-6" />,
    items: [
      { id: 'sup1', name: 'Frites', price: 1.5 },
      { id: 'sup2', name: 'Fromage', price: 1.5 },
    ],
  },
  {
    id: 'boissons',
    title: 'BOISSONS',
    icon: <Coffee className="w-6 h-6" />,
    items: [
      { id: 'b1', name: 'Express', price: 1.8 },
      { id: 'b2', name: 'Capucin', price: 2.0 },
      { id: 'b3', name: 'Direct', price: 2.2 },
      { id: 'b4', name: 'Américain', price: 2.0 },
      { id: 'b5', name: 'Ricoré', price: 2.0 },
      { id: 'b6', name: 'Nescafé', price: 2.0 },
      { id: 'b7', name: 'Thé', price: 1.2 },
      { id: 'b8', name: 'Thé aux amandes', price: 2.5 },
      { id: 'b9', name: 'Thé menthe', price: 1.9 },
      { id: 'b10', name: 'Canette', price: 2.0 },
      { id: 'b11', name: 'Citronnade', price: 2.4 },
      { id: 'b12', name: 'Citronnade aux amandes', price: 2.4 },
      { id: 'b13', name: 'Jus d’orange', price: 2.4 },
      { id: 'b14', name: 'Eau (0.5L)', price: 0.9 },
      { id: 'b15', name: 'Eau (1L)', price: 1.2 },
      { id: 'b16', name: 'Eau bouteille', price: 2.0 },
    ],
  },
  {
    id: 'viennoiseries',
    title: 'VIENNOISERIES & GÂTEAUX',
    icon: <Croissant className="w-6 h-6" />,
    items: [
      { id: 'v1', name: 'Croissant', price: 1.4 },
      { id: 'v2', name: 'Croissant amandes', price: 2.4 },
      { id: 'v3', name: 'Pain chocolat', price: 1.3 },
      { id: 'v4', name: 'Millefeuille', price: 1.4 },
      { id: 'v5', name: 'Gâteau', price: 2.5 },
      { id: 'v6', name: 'Pâté', price: 1.6 },
      { id: 'v7', name: 'Cake', price: 1.8 },
      { id: 'v8', name: 'Morceau cake', price: 1.2 },
    ],
  },
];