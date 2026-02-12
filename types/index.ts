export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    originalPrice?: number;
    image: string;
    alt: string;
    isNew?: boolean;
    isSoldOut?: boolean;
    description?: string;
}

export interface CartItem extends Product {
    quantity: number;
    size: string;
}

export interface Order {
    id: string;
    date: string;
    items: CartItem[];
    total: number;
    status: 'Processing' | 'Shipped' | 'Delivered';
}
