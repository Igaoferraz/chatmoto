
export const formatPhone = (value: string): string => {
  if (!value) return value;
  const phoneNumber = value.replace(/[^\d]/g, '');
  const phoneNumberLength = phoneNumber.length;
  if (phoneNumberLength < 3) return phoneNumber;
  if (phoneNumberLength < 7) {
    return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2)}`;
  }
  return `(${phoneNumber.slice(0, 2)}) ${phoneNumber.slice(2, 7)}-${phoneNumber.slice(7, 11)}`;
};

export const formatCurrency = (value: string): string => {
  if (!value) return 'R$ 0,00';
  const cleanValue = value.replace(/[^\d]/g, '');
  const numberValue = parseInt(cleanValue, 10) / 100;
  if (isNaN(numberValue)) return 'R$ 0,00';
  
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(numberValue);
};

export const generateId = () => Math.random().toString(36).substr(2, 9);
