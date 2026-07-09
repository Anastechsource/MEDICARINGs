import styled from 'styled-components';
import { Container } from './ui/Container';

const Banner = styled.section`
  background: linear-gradient(120deg, #7c5cfc 0%, #a48afc 100%);
  border-radius: ${({ theme }) => theme.radius.lg};
  margin: 0 auto 96px;
  max-width: 1200px;
  padding: 64px 40px;
  text-align: center;
  position: relative;
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin: 0 20px 64px;
    padding: 48px 24px;
  }
`;

const Dots = styled.div`
  position: absolute;
  bottom: -60px;
  left: -60px;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  background-image: radial-gradient(rgba(255, 255, 255, 0.35) 2px, transparent 2px);
  background-size: 14px 14px;
  opacity: 0.6;
`;

const Content = styled.div`
  position: relative;
  z-index: 1;

  h2 {
    color: #fff;
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    max-width: 620px;
    margin: 0 auto 28px;
  }
`;

const SearchRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;

  input {
    padding: 14px 20px;
    border-radius: ${({ theme }) => theme.radius.pill};
    border: none;
    min-width: 260px;
    font-size: 0.95rem;
  }

  button {
    padding: 14px 26px;
    border-radius: ${({ theme }) => theme.radius.pill};
    background: ${({ theme }) => theme.colors.dark};
    color: #fff;
    font-weight: 600;
    transition: transform 0.2s ease;
  }

  button:hover {
    transform: translateY(-2px);
  }
`;

function CTABanner() {
  return (
    <Container>
      <Banner>
        <Dots aria-hidden="true" />
        <Content>
          <h2>Bring your customer services the next level of excellence.</h2>
          <SearchRow
            as="form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input type="email" placeholder="Enter your email" aria-label="Email address" />
            <button type="submit">Get Started</button>
          </SearchRow>
        </Content>
      </Banner>
    </Container>
  );
}

export default CTABanner;
