import styled from 'styled-components';
import { Container, Section, SectionHeading } from './ui/Container';
import { PrimaryButton } from './ui/Button';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  align-items: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
  }
`;

const MapCard = styled.div`
  position: relative;
  background: ${({ theme }) => theme.colors.bgSoft};
  border-radius: ${({ theme }) => theme.radius.lg};
  min-height: 320px;
  background-image:
    linear-gradient(${({ theme }) => theme.colors.border} 1px, transparent 1px),
    linear-gradient(90deg, ${({ theme }) => theme.colors.border} 1px, transparent 1px);
  background-size: 28px 28px;
  overflow: hidden;
`;

const Pin = styled.div`
  position: absolute;
  top: 30%;
  left: 40%;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  box-shadow: 0 0 0 8px rgba(124, 92, 252, 0.2);
`;

const BookingCard = styled.div`
  position: absolute;
  bottom: 20px;
  left: 20px;
  right: 20px;
  background: #fff;
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 18px;
  box-shadow: ${({ theme }) => theme.shadow.card};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  strong {
    display: block;
    font-size: 0.95rem;
  }

  small {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.8rem;
  }

  button {
    padding: 9px 18px;
    font-size: 0.85rem;
  }
`;

const Copy = styled.div`
  h2 {
    font-size: clamp(1.5rem, 3vw, 2rem);
    margin-bottom: 14px;
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    margin-bottom: 24px;
  }
`;

const FeatureList = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-bottom: 28px;

  li {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.92rem;
  }

  li::before {
    content: '✓';
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primaryLight};
    color: ${({ theme }) => theme.colors.primary};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.7rem;
    flex-shrink: 0;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const FEATURES = [
  'Personalized Health Assessment',
  'Patient Education',
  'Integration with Pharmacy Services',
  'Virtual Health Assistant',
  'Emergency Contact Feature',
  'Health Tracking',
];

function ConsultOnline() {
  return (
    <Section>
      <Container>
        <SectionHeading style={{ marginBottom: '56px' }}>
          <h2>Patients can consult with healthcare providers from the comfort of their homes</h2>
          <p>Eliminating travel time and costs, and reducing waiting times for everyone.</p>
        </SectionHeading>

        <Grid>
          <MapCard aria-hidden="true">
            <Pin />
            <BookingCard>
              <div>
                <strong>Dr. Emma Chen</strong>
                <small>Available today, 3:00 PM</small>
              </div>
              <PrimaryButton>Book Appointment</PrimaryButton>
            </BookingCard>
          </MapCard>

          <Copy>
            <span
              style={{
                color: '#7C5CFC',
                fontWeight: 600,
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Features
            </span>
            <h2>Additional Medical Features</h2>
            <p>
              Our platform is focused on providing care, routines, services, and mental
              health support to patients wherever they are.
            </p>
            <FeatureList>
              {FEATURES.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </FeatureList>
            <PrimaryButton>Book a Session →</PrimaryButton>
          </Copy>
        </Grid>
      </Container>
    </Section>
  );
}

export default ConsultOnline;
