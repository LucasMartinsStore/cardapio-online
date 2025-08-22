import { CategoryType } from '../../../shared/enum/category-type';

export interface MenuItem {
  id: number;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  category: CategoryType;
}
