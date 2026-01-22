export interface Countrie {
  name: {
    common: string;      // El nombre está aquí dentro
    official: string;
  };
  flags: {
    png: string;         // La imagen está aquí
    svg: string;
    alt?: string;
  };
}