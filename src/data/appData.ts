import { Trophy, Speedometer2, Hammer } from 'react-bootstrap-icons';
// Importamos nuestros tipos
import type { Service, Testimonial } from '../types/AppTypes';

export const WHATSAPP_NUMBER = '+54 9 291 444-2173'; 

// Función helper para crear los links de WhatsApp
const createWhatsAppLink = (message: string) => {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

// Datos para las 3 tarjetas de servicio
export const servicesData: Service[] = [
    {
        icon: Hammer,
        title: 'Entrenamiento de Gimnasio',
        text: 'Planes de hipertrofia y definición. Diseñamos rutinas de gimnasio optimizadas para que ganes masa muscular.',
        whatsappLink: createWhatsAppLink(
            'Hola Ulises, ¡quiero más información sobre el Entrenamiento de Gimnasio!'
        ),
    },
    {
        icon: Speedometer2,
        title: 'Entrenamiento Funcional',
        text: 'Gana fuerza, movilidad y equilibrio para tu vida diaria. Movimientos que preparan tu cuerpo para cualquier desafío.',
        whatsappLink: createWhatsAppLink(
            'Hola Ulises, ¡quiero más información sobre el Entrenamiento Funcional!'
        ),
    },
    {
        icon: Trophy,
        title: 'Preparación para Fútbol',
        text: 'Mejora tu velocidad, agilidad y potencia en el campo. Programas específicos para jugadores que buscan el alto rendimiento.',
        whatsappLink: createWhatsAppLink(
            'Hola Ulises, ¡quiero más información sobre la Preparación para Fútbol!'
        ),
    },
];

// Datos para los testimonios (cuando los tengas)
export const testimonialsData: Testimonial[] = [
    {
        quote: '¡Increíble! Ulises me ayudó a superar mis marcas personales en solo 3 meses. Un profesional total.',
        author: 'Juan P. - Cliente de Gimnasio',
    },
    {
        quote: 'Me sentía estancado y sin energía. El entrenamiento funcional cambió mi día a día. ¡Gracias Ulises!',
        author: 'Maria G. - Cliente de Funcional',
    },
];