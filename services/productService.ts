import { Product } from '../types';

const PRODUCT_STORAGE_KEY = 'dominio_mercado_radar_products';

const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Corretor Postural Magnético',
    category: 'Saúde & Bem-estar',
    price: 89.90,
    margin: 65,
    competition: 'Média',
    solvesProblem: true,
    imageUrl: 'https://images.unsplash.com/photo-1544367563-12123d8d5e64?q=80&w=1000&auto=format&fit=crop',
    description: 'Resolve dores nas costas imediatas. Alta demanda no TikTok por vídeos de "antes e depois".',
  },
  {
    id: '2',
    name: 'Mini Impressora Térmica',
    category: 'Eletrônicos',
    price: 120.00,
    margin: 40,
    competition: 'Alta',
    solvesProblem: false,
    imageUrl: 'https://images.unsplash.com/photo-1626218174358-77b7f9dd4369?q=80&w=1000&auto=format&fit=crop',
    description: 'Produto viral para estudantes, mas mercado já está bem saturado.',
  },
  {
    id: '3',
    name: 'Kit Clareador Dental LED',
    category: 'Beleza',
    price: 150.00,
    margin: 70,
    competition: 'Baixa',
    solvesProblem: true,
    imageUrl: 'https://images.unsplash.com/photo-1559599189-fe84fea4eb8b?q=80&w=1000&auto=format&fit=crop',
    description: 'Alta margem e pouca concorrência de qualidade no mercado nacional. Forte apelo visual.',
  }
];

export const getProducts = (): Product[] => {
  const stored = localStorage.getItem(PRODUCT_STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(INITIAL_PRODUCTS));
    return INITIAL_PRODUCTS;
  }
  return JSON.parse(stored);
};

export const saveProduct = (product: Product) => {
  const products = getProducts();
  const existingIndex = products.findIndex(p => p.id === product.id);
  
  if (existingIndex >= 0) {
    products[existingIndex] = product;
  } else {
    products.push(product);
  }
  
  localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(products));
};

export const deleteProduct = (productId: string) => {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== productId);
  localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(filtered));
};