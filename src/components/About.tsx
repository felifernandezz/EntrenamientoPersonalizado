import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';

export function About() {

    // TODO: CAMBIAR FOTO DE ULISES
    // 1. Guarda su foto de perfil como `public/images/ulises-profile.jpg`.
    // 2. Reemplaza la URL de abajo por: `/images/ulises-profile.jpg`
    const profileImageUrl = '/images/foto_ulises.png';

    return (
        <section id="sobre-mi" className="py-5 bg-body-tertiary">
            <Container>
                <Row className="align-items-center g-5">
                    <Col md={6} className="text-center">
                        <Image
                            src={profileImageUrl}
                            roundedCircle
                            fluid
                            alt="Foto del entrenador personal Ulises"
                            className="shadow-lg"
                            style={{ maxWidth: '400px', width: '100%' }}
                        />
                    </Col>
                    <Col md={6}>
                        <span className="text-primary fw-bold text-uppercase">Conóceme</span>
                        <h2 className="display-5 fw-bold mt-2 mb-3">Hola, soy Ulises</h2>
                        <p className="fs-5 text-muted mb-3">
                            Soy un entrenador personal apasionado por el fitness y el rendimiento deportivo. Mi misión es ayudarte a transformar tu cuerpo y tu mentalidad.
                        </p>
                        <p className="fs-5 text-muted mb-4">
                            Con años de experiencia en entrenamiento funcional, musculación y preparación física para fútbol, diseño planes 100% personalizados para que superes tus límites y logres resultados reales y sostenibles.
                        </p>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}