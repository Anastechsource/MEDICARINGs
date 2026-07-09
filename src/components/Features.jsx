import styled from 'styled-components';
import { Container, Section, SectionHeading } from './ui/Container';
import { PrimaryButton } from './ui/Button';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const TripleGrid = styled(Grid)`
  grid-template-columns: repeat(3, 1fr);

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.colors.bgCard};
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 32px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${({ theme }) => theme.shadow.hover};
  }

  h3 {
    font-size: 1.15rem;
    margin: 16px 0 8px;
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.92rem;
  }
`;

const Badge = styled.span`
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.primaryLight};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
`;

const MockFrame = styled.div`
  margin-top: 20px;
  background: #fff;
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 20px;
  min-height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.8rem;
  border: 1px dashed ${({ theme }) => theme.colors.border};
`;

const CTACard = styled(Card)`
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;

  p {
    color: rgba(255, 255, 255, 0.85);
    margin-bottom: 20px;
  }

  button {
    align-self: flex-start;
  }
`;

const FEATURES = [
  {
    icon: '📱',
    title: 'Mobile Health Apps',
    desc: 'Tools for patients to track symptoms, medications, and appointments on the go.',
    mock: 'App preview — symptom & medication tracker',
  },
  {
    icon: '🔒',
    title: 'Secure Messaging Systems',
    desc: 'HIPAA-compliant platforms that let patients message their care team securely.',
    mock: 'Chat preview — encrypted care team messaging',
  },
  {
    icon: '📊',
    title: 'Personal Health Dashboard',
    desc: 'Track vitals, medications, and appointments in one place, all in real time.',
    mock: 'Dashboard preview — vitals & appointment overview',
  },
  {
    icon: '📅',
    title: 'Appointment Booking System',
    desc: 'Book, reschedule, or cancel appointments with a few taps, no phone calls needed.',
    mock: 'Calendar preview — real-time booking slots',
  },
];

const TRIPLE = [
  {
    icon: '💊',
    title: 'Online Prescription Services',
    desc: 'Facilitate easy ordering and home delivery of prescribed medication.',
  },
  {
    icon: '🌍',
    title: 'Online Global Service',
    desc: 'We provide care coordination for patients from any country, anywhere.',
  },
];

function Features() {
  return (
    <Section id="services">
      <Container>
        <SectionHeading>
          <span>Features</span>
          <h2>Discover Our Benefits &amp; Features</h2>
        </SectionHeading>

        <Grid>
          {FEATURES.map((f) => (
            <Card key={f.title}>
              <Badge aria-hidden="true">{f.icon}</Badge>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
              <MockFrame>{f.mock}</MockFrame>
            </Card>
          ))}
        </Grid>

        <TripleGrid>
          {TRIPLE.map((f) => (
            <Card key={f.title}>
              <Badge aria-hidden="true">{f.icon}</Badge>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </Card>
          ))}
          <CTACard>
            <h3>Explore our more amazing services</h3>
            <p>See everything Medicare has to offer for your care team.</p>
            <PrimaryButton style={{ background: '#fff', color: '#7C5CFC', boxShadow: 'none' }}>
              Explore Now →
            </PrimaryButton>
          </CTACard>
        </TripleGrid>
      </Container>
    </Section>
  );
}

export default Features;
