import React from 'react';
import { Col, Card } from 'react-bootstrap';
import type { Service } from '../types/AppTypes'; // Importamos el tipo

interface ServiceCardProps {
    service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
    const IconComponent = service.icon;

    // Usamos la tarjeta completa (Card) como un link (as="a")
    // y le pasamos el link de WhatsApp.
    return (
        <Col md={4} className="mb-4">
            <Card
                as="a" // ¡La magia! Convierte la tarjeta en un <a>
                href={service.whatsappLink} // El link dinámico de WhatsApp
                target="_blank" // Abre en una nueva pestaña
                rel="noopener noreferrer" // Buena práctica de seguridad
                className="h-100 text-center shadow-sm text-decoration-none text-body transform-hover"
            >
                <Card.Body className="p-4 p-xl-5">
                    <IconComponent className="display-4 text-primary mb-3" />
                    <Card.Title as="h3" className="fs-4 fw-bold mb-3">{service.title}</Card.Title>
                    <Card.Text className="text-muted">{service.text}</Card.Text>
                </Card.Body>
                <Card.Footer className="bg-primary text-white fw-bold border-0">
                    ¡Consultar por WhatsApp!
                </Card.Footer>
            </Card>
        </Col>
    );
}