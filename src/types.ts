export interface Product {
  id: string;
  name: string;
  category: 'Beef' | 'Pork' | 'Poultry' | 'Lamb' | 'Specialty';
  pricePerKg: number;
  description: string;
  imageColor: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderFormData {
  businessName: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  specialInstructions: string;
}