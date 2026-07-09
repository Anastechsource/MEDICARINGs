import styled from 'styled-components';
import { Container, Section, SectionHeading } from './ui/Container';

const LogoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const LogoCard = styled.div`
  background: ${({ theme }) => theme.colors.bgSoft};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.sm};
  padding: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textMuted};
  letter-spacing: 0.02em;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const COMPANIES = ['nexus', 'hues.', 'bright', 'hues.', 'nest', 'atlas', 'nest', 'atlas'];

function TrustedBy() {
  return (
    <Section $tight id="about">
      <Container>
        <SectionHeading>
          <h2>Trusted by 100+ Global top company</h2>
          <p>Businesses everywhere partner with Medicare for their healthcare access needs.</p>
        </SectionHeading>
        <LogoGrid>
          {COMPANIES.map((name, i) => (
            <LogoCard key={`${name}-${i}`}>{name}</LogoCard>
          ))}
        </LogoGrid>
      </Container>
    </Section>
  );
}

export default TrustedBy;
