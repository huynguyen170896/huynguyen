
export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  originalPrice: number;
  discountPrice: number;
  badge: 'Deal hot' | 'Bán chạy' | 'Giảm sâu';
  affiliateUrl: string;
}

// Chuyển link pubhtml sang pub?output=csv để lấy dữ liệu thô
export const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vSGvexCvouT0d0vV1lwxeJbB4IuZktmdxh3tZEzWHmLJU_l6TgNfPekqLlCzU1joA/pub?output=csv";
