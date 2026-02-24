export interface PaginationMeta {
  TotalPage: number;
  TotalData: number;
  isNext: boolean;
  isPrevious: boolean;
}

// Represents a single Hadith Book collection 
export interface HadithBook {
  Id: number;
  Name: string;
  Title: string;
  ArabicTitle: string;
  TotalHadith: number;
  TotalAvailableHadith: number;
  ImageUrl: string;
  contentBaseUrl: string;
  HasBooks: boolean;
  HasChapters: boolean;
  IsActive: boolean;
  IsFavorite: boolean;
  Language: string;
}

// Represents a chapter within a specific Hadith Book 
export interface HadithChapter {
  Id: number;
  BookId: number;
  ChapterNo: number;
  Name: string;
  ArabicName: string;
  HadithStartNumber: number;
  HadithEndNumber: number;
  NumberOfHadith: number;
  ImageUrl: string;
  contentBaseUrl: string;
  IsActive: boolean;
  IsFavorite: boolean;
  Language: string;
}

// Represents an individual Hadith 
export interface Hadith {
  Id: number;
  BookId: number;
  BookName: string;
  ChapterNo: number;
  ChapterName: string;
  BabNumber: string;
  BabName: string;
  HadithNumber: string;
  HadithText: string;
  HadithArabicText: string;
  OurHadithNumber: number;
  IsActive: boolean;
  IsFavorite: boolean;
  Language: string;
}

// Standardized API Response Wrapper for our Open Source API
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  pagination?: PaginationMeta;
  data: T | null;
}
