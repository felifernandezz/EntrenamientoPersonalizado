import React from 'react';
import { Container, Row } from 'react-bootstrap';
import { servicesData } from '../data/appData'; // Importamos los datos
import { ServiceCard } from './ServiceCard'; // Importamos el sub-componente

export function Services() {
    return (
        <section id="servicios" className="py-5 bg-body">
            <Container>
                <div className="text-center mb-5">
                    <span className="text-primary fw-bold text-uppercase">Especialidades</span>
                    <h2 className="display-5 fw-bold mt-2">Planes Creados Para Ti</h2>
                </div>

                <Row>
                    {servicesData.map(service => (
                        <ServiceCard key={service.title} service={service} />
                    ))}
                </Row>
            </Container>
        </section>
    );
}