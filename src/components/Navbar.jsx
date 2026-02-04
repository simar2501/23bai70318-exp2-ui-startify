import{Navbar,Container,Nav}from"react-bootstrap"

const NavbarComponent=()=>{
return(
<Navbar bg="dark" variant="dark" expand="lg">
<Container>
<Navbar.Brand href="#home">Startify</Navbar.Brand>
<Nav className="ms-auto">
<Nav.Link href="#home">Home</Nav.Link>
<Nav.Link href="#features">Features</Nav.Link>
<Nav.Link href="#contact">Contact</Nav.Link>
</Nav>
</Container>
</Navbar>
)
}
export default NavbarComponent
