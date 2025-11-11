import React from 'react';
import { Container, Row } from 'react-bootstrap';
import { testimonialsData } from '../data/appData';
import { TestimonialCard } from './TestimonialCard';

export function Testimonials() {
    return (
        <section id="testimonios" className="py-5 bg-primary-subtle">
            <Container>
                <div className="text-center mb-5">
                    <h2 className="display-5 fw-bold">Lo Que Dicen Sus Clientes</h2>
                    <p className="fs-5 text-muted">Resultados reales, personas reales.</p>
                </div>

                <Row className="justify-content-center">
                    {testimonialsData.map(testimonial => (
                        <TestimonialCard key={testimonial.author} testimonial={testimonial} />
                    ))}
                </Row>
            </Container>
        </section>
    );
}