// Tipo para una tarjeta de servicio
export interface Service {
    icon: React.ElementType; // El componente de ícono (ej. Dumbbell)
    title: string;
    text: string;
    whatsappLink: string; 
}

// Tipo para un testimonio
export interface Testimonial {
    quote: string;
    author: string;
}