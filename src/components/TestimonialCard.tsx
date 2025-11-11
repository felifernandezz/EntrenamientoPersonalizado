import React from 'react';
import { Col, Card } from 'react-bootstrap';
import { ChatQuote } from 'react-bootstrap-icons';
import type { Testimonial } from '../types/AppTypes';

interface TestimonialCardProps {
    testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
    return (
        <Col md={6} className="mb-4">
            <Card className="h-100 shadow-sm bg-body-secondary">
                <Card.Body className="p-4">
                    <ChatQuote className="fs-3 text-primary mb-3" />
                    <Card.Text className="fs-5 fst-italic mb-3">"{testimonial.quote}"</Card.Text>
                    <Card.Text className="fw-bold text-end text-primary">
                        - {testimonial.author}
                    </Card.Text>
                </Card.Body>
            </Card>
        </Col>
    );
}