import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Whatsapp } from 'react-bootstrap-icons';
import { WHATSAPP_NUMBER } from '../data/appData';

export function Contact() {

    // Link de WhatsApp genérico (sin mensaje pre-cargado)
    // Usa el mismo número que definiste en appData.ts
    const genericWhatsAppLink = WHATSAPP_NUMBER // TODO: Reemplaza este número

    return (
        <section id="contacto" className="py-5 text-center bg-body-tertiary">
            <Container>
                <Row className="justify-content-center">
                    <Col md={8}>
                        <h2 className="display-5 fw-bold mb-3">Empieza tu Transformación Hoy</h2>
                        <p className="fs-5 text-muted mb-4">
                            ¿Listo para dar el primer paso? Envíame un mensaje y agendemos tu sesión de evaluación. Sin compromiso.
                        </p>
                        <Button
                            href={genericWhatsAppLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="success" // Color de WhatsApp
                            size="lg"
                            className="fw-bold px-5 py-3 shadow-lg"
                        >
                            <Whatsapp className="me-2" />
                            ¡Contactar por WhatsApp!
                        </Button>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}