import React, { useState } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { SunFill, MoonFill } from 'react-bootstrap-icons';
import { useTheme } from '../context/ThemeContext'; // Importamos el hook del tema

export function HeaderComponent() {
    const [expanded, setExpanded] = useState(false);
    const { theme, toggleTheme } = useTheme(); // Usamos el contexto

    return (
        <Navbar
            bg="body-tertiary" // Color de fondo adaptable
            expand="lg"
            className="shadow-sm fixed-top"
            expanded={expanded}
            onToggle={() => setExpanded(!expanded)}
        >
            <Container>
                <Navbar.Brand href="#inicio" className="fs-3 fw-bold text-primary">
                    Ulises Fitness
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        {/* Links de navegación */}
                        <Nav.Link href="#inicio" onClick={() => setExpanded(false)}>Inicio</Nav.Link>
                        <Nav.Link href="#sobre-mi" onClick={() => setExpanded(false)}>Sobre Mí</Nav.Link>
                        <Nav.Link href="#servicios" onClick={() => setExpanded(false)}>Servicios</Nav.Link>
                        <Nav.Link href="#testimonios" onClick={() => setExpanded(false)}>Testimonios</Nav.Link>

                        {/* Botón de Contacto (en el Navbar para móviles) */}
                        <Nav.Link href="#contacto" onClick={() => setExpanded(false)} className="d-lg-none fw-bold text-primary">¡Contactar!</Nav.Link>

                        {/* Botón de Tema (Sol/Luna) */}
                        <Button
                            variant="outline-secondary"
                            onClick={toggleTheme}
                            className="ms-lg-3 mt-2 mt-lg-0 rounded-circle p-2 lh-1"
                            aria-label="Cambiar tema"
                        >
                            {theme === 'light' ? <MoonFill /> : <SunFill />}
                        </Button>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}