import React from 'react';
import { Container } from 'react-bootstrap';
import { Instagram, Whatsapp, Facebook } from 'react-bootstrap-icons';

export function FooterComponent() {
    return (
        <footer className="py-5 bg-dark text-white-50">
            <Container className="text-center">
                <div className="mb-3">
                    <a href="#" className="text-white-50 fs-3 me-4" aria-label="Instagram">
                        <Instagram />
                    </a>
                    <a href="#" className="text-white-50 fs-3 me-4" aria-label="WhatsApp">
                        <Whatsapp />
                    </a>
                    <a href="#" className="text-white-50 fs-3" aria-label="Facebook">
                        <Facebook />
                    </a>
                </div>
                <p className="fw-bold text-white fs-5">Ulises Fitness</p>
                <p className="mb-0">&copy; 2025 Todos los derechos reservados.</p>
            </Container>
        </footer>
    );
}