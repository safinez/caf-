import React from 'react';

export interface MenuItem {
  id: string;
  name: string;
  price?: number; // Price is optional because some sections in the prompt didn't specify prices
}

export interface MenuCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  items: MenuItem[];
}