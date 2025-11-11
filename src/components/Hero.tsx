import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

export function Hero() {

    // TODO: CAMBIAR IMAGEN DE GIMNASIO
    // 1. Crea la carpeta `public/images/`.
    // 2. Guarda tu imagen de fondo como `public/images/gym-bg.jpg`.
    // 3. Reemplaza la URL de abajo por: `url('/images/gym-bg.jpg')`
    const heroImageUrl = '/images/foto_gim.jpg';

    const heroStyle = {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('${heroImageUrl}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
    };

    return (
        <section
            id="inicio"
            className="d-flex align-items-center text-white text-center"
            style={heroStyle}
        >
            <Container>
                <Row className="justify-content-center">
                    <Col md={10} lg={8}>
                        {/* Esta es la frase que pediste */}
                        <h1 className="display-3 fw-bolder text-uppercase">
                            La disciplina es el puente entre tus metas y tus logros
                        </h1>
                        <p className="fs-4 fw-light my-4">
                            Planes de entrenamiento personalizados para alcanzar tu mejor versión.
                        </p>
                        <Button href="#servicios" variant="primary" size="lg" className="fw-bold px-5 py-3">
                            Ver Servicios
                        </Button>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}