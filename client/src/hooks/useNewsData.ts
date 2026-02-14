import { useState, useEffect } from 'react';
import { trpc } from '@/lib/trpc';

export interface NewsItem {
  id: number;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  date: string;
  category: 'official' | 'academic' | 'campus' | 'achievement';
  image: string;
  isFeatured?: boolean;
  url: string;
  contentZh: string;
  contentEn: string;
}

export function useNewsData() {
  const { data: newsItems, isLoading, error } = trpc.news.list.useQuery({});
  
  const transformedNews: NewsItem[] = (newsItems || []).map(item => ({
    id: item.id,
    title: item.title,
    titleEn: item.titleEn || item.title,
    summary: item.summary || '',
    summaryEn: item.summaryEn || item.summary || '',
    date: item.publishDate ? new Date(item.publishDate).toISOString().split('T')[0] : '',
    category: item.category as 'official' | 'academic' | 'campus' | 'achievement',
    image: item.image || '',
    isFeatured: item.isFeatured || false,
    url: item.url || '',
    contentZh: item.contentZh || '',
    contentEn: item.contentEn || '',
  }));

  return {
    newsData: transformedNews,
    isLoading,
    error,
  };
}

export function useNewsDetail(id: number | null) {
  const { data: newsItem, isLoading, error } = trpc.news.get.useQuery(
    { id: id! },
    { enabled: !!id }
  );

  const transformedNews: NewsItem | null = newsItem ? {
    id: newsItem.id,
    title: newsItem.title,
    titleEn: newsItem.titleEn || newsItem.title,
    summary: newsItem.summary || '',
    summaryEn: newsItem.summaryEn || newsItem.summary || '',
    date: newsItem.publishDate ? new Date(newsItem.publishDate).toISOString().split('T')[0] : '',
    category: newsItem.category as 'official' | 'academic' | 'campus' | 'achievement',
    image: newsItem.image || '',
    isFeatured: newsItem.isFeatured || false,
    url: newsItem.url || '',
    contentZh: newsItem.contentZh || '',
    contentEn: newsItem.contentEn || '',
  } : null;

  return {
    newsItem: transformedNews,
    isLoading,
    error,
  };
}
