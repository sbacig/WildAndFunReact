import styled from 'styled-components';

const FooterContainer = styled.footer`
  background-color: #34495e;
  color: white;
  padding: 2rem 0;
  margin-top: auto; // Empuja el footer al fondo
  text-align: center;
`;

const Footer = () => {
  return (
    <FooterContainer>
      <div className="container">
        <p>&copy; 2024 Wild & Fun Adventure. Todos los derechos reservados.</p>
        <small>Especialistas en equipamiento outdoor.</small>
      </div>
    </FooterContainer>
  );
};

export default Footer;