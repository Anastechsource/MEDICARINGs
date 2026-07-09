import styled from 'styled-components';
import { Container, Section, SectionHeading } from './ui/Container';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 28px;
  text-align: left;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${({ theme }) => theme.shadow.hover};
  }
`;

const Top = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
`;

const Avatar = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #d9c9fb, #7c5cfc);
  flex-shrink: 0;
`;

const Name = styled.div`
  h4 {
    font-size: 1.05rem;
  }

  span {
    font-size: 0.82rem;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

const Desc = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
  margin-bottom: 18px;
`;

const Connect = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

const CONSULTANTS = [
  { name: 'Miles', role: 'Medical Specialist', desc: 'Offers program education for preventive care, nutrition, and mental health.' },
  { name: 'Nguyen', role: 'Cardiologist', desc: 'Offers program-focused education for heart care, nutrition, and prevention.' },
  { name: 'Flores', role: 'Care Consultant', desc: 'Offers program education for preventive care, nutrition, and mental health.' },
];

function Consultants() {
  return (
    <Section id="consultants">
      <Container>
        <SectionHeading>
          <h2>Collaborate with our best consultant by online</h2>
        </SectionHeading>
        <Grid>
          {CONSULTANTS.map((c) => (
            <Card key={c.name}>
              <Top>
                <Avatar aria-hidden="true" />
                <Name>
                  <h4>{c.name}</h4>
                  <span>{c.role}</span>
                </Name>
              </Top>
              <Desc>{c.desc}</Desc>
              <Connect aria-label={`Connect with ${c.name}`}>→</Connect>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}

export default Consultants;
