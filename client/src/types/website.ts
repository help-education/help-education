
import React from 'react';

export interface PageNode {
  id: string;
  label: string;    // Chinese Label
  labelEn: string;  // English Label
  type: 'page' | 'category' | 'custom';
  componentKey?: string;
  children?: PageNode[];
  content?: PageContent;
  icon?: React.ReactNode; 
  isHidden?: boolean; 
}

export interface PageContent {
  title: string;
  subtitle?: string;
  image?: string;
  body: React.ReactNode;
}

export interface NavContextType {
  currentPath: string[]; 
  navigateTo: (path: string[]) => void;
}

export interface TimelineStep {
  title: string;
  date: string;
  description: string;
  icon?: React.ReactNode;
}

export interface CostData {
  region: string;
  cost: number;
  currency: string;
  display: string;
}
