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

const Avatar = styled.img`
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
  border: 2.5px solid ${({ theme }) => theme.colors.primaryLight};
  box-shadow: 0 4px 12px rgba(124, 92, 252, 0.15);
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
  { name: 'Miles', role: 'Medical Specialist', desc: 'Offers program education for preventive care, nutrition, and mental health.', avatar: '/avatar_miles.png' },
  { name: 'Nguyen', role: 'Cardiologist', desc: 'Offers program-focused education for heart care, nutrition, and prevention.', avatar: '/avatar_nguyen.png' },
  { name: 'Flores', role: 'Care Consultant', desc: 'Offers program education for preventive care, nutrition, and mental health.', avatar: '/avatar_flores.png' },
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
                <Avatar src={c.avatar} alt={`Dr. ${c.name}`} />
                <Name>
                  <h4>Dr. {c.name}</h4>
                  <span>{c.role}</span>
                </Name>
              </Top>
              <Desc>{c.desc}</Desc>
              <Connect aria-label={`Connect with Dr. ${c.name}`}>→</Connect>
            </Card>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}

export default Consultants;
