export interface Credentials {
  username: string;
  password: string;
}

export interface OrderData {
  name: string;
  country: string;
  city: string;
  card: string;
  month: string;
  year: string;
}

export const PRODUCTS = {
  sonyVaioI7: 'Sony vaio i7',
  sonyVaioI5: 'Sony vaio i5',
  samsungGalaxyS6: 'Samsung galaxy s6',
} as const;

export const ORDER_DATA: OrderData = {
  name: 'Test User',
  country: 'Egypt',
  city: 'Assiut',
  card: '4111111111111111',
  month: '12',
  year: '2030',
};

export function createUser(prefix = 'qa_user'): Credentials {
  const stamp = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return {
    username: `${prefix}_${stamp}`,
    password: `Pass@${stamp}`,
  };
}
