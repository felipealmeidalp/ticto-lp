/**
 * Hotéis recomendados próximos ao Teatro Bradesco (seção Local).
 * Dados transcritos exatamente do original.
 */
export interface Hotel {
  name: string;
  address: string;
  phone: string;
}

export const hotels: Hotel[] = [
  {
    name: "Holiday Inn Parque Anhembi",
    address:
      "Rua Professor Milton Rodriguez, 100 - Parque Anhembi, São Paulo - SP, CEP 02009-040",
    phone: "0800 770 0858",
  },
  {
    name: "Rio Hotel by Bourbon São Paulo Barra Funda",
    address:
      "Av. Marquês de São Vicente, 77 - Várzea da Barra Funda, São Paulo - SP, CEP 01139-001",
    phone: "(11) 3512-8787",
  },
  {
    name: "Novotel São Paulo Center Norte",
    address:
      "Av. Zaki Narchi, 500 - Vila Guilherme, São Paulo - SP, 02029-000",
    phone: "(11) 2224-4000",
  },
  {
    name: "ibis Styles São Paulo Anhembi",
    address: "Av. Cruzeiro do Sul, 1709 - Santana, São Paulo - SP, 02031-000",
    phone: "(11) 3336-5400",
  },
];
