export type LegalConfig = {
  companyName: string;
  inn: string;
  ogrn: string;
  address: string;
  email: string;
  privacyUpdated: string;
};

export const legal: LegalConfig = {
  companyName: 'ООО «Гипербезопасность»', // TODO: реальное юрлицо
  inn: '[ИНН]', // TODO
  ogrn: '[ОГРН]', // TODO
  address: 'Москва, [адрес уточняется]', // TODO
  email: 'contact@hyperbezopasnost.ru', // TODO
  privacyUpdated: '20.12.2026',
};
