import { useState } from 'react';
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

const TerminalCard = styled.div`
  position: relative;
  background: linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%);
  border-radius: ${({ theme }) => theme.radius.lg};
  padding: 32px;
  min-height: 380px;
  box-shadow: ${({ theme }) => theme.shadow.hover};
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.1);

  &::before {
    content: '';
    position: absolute;
    top: -50px;
    right: -50px;
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background: rgba(0, 128, 105, 0.3);
    filter: blur(50px);
    pointer-events: none;
  }
`;

const TerminalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 14px;
  margin-bottom: 20px;
  font-size: 0.85rem;
`;

const ActiveConsultantInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #008069, #00BFA5);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    border: 2px solid rgba(255, 255, 255, 0.2);
  }

  .details {
    span {
      display: block;
    }
    .name {
      font-size: 0.95rem;
      font-weight: 700;
    }
    .role {
      font-size: 0.75rem;
      color: #94a3b8;
    }
  }
`;

const ModeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
  margin-bottom: 20px;
`;

const ModeBtn = styled.button`
  background: ${({ $active }) => ($active ? 'rgba(0, 128, 105, 0.25)' : 'rgba(255, 255, 255, 0.05)')};
  border: 1px solid ${({ $active, theme }) => ($active ? theme.colors.primary : 'rgba(255, 255, 255, 0.1)')};
  color: #fff;
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 12px 6px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.75rem;
  font-weight: 600;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;

  &:hover {
    background: rgba(0, 128, 105, 0.2);
    border-color: rgba(0, 128, 105, 0.5);
  }
`;

const BookingResult = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.85rem;

  .price {
    font-size: 1.1rem;
    font-weight: 700;
    color: #38bdf8;
  }
`;

const Copy = styled.div`
  h2 {
    font-size: clamp(1.6rem, 3vw, 2.2rem);
    margin-bottom: 16px;
    line-height: 1.3;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    margin-bottom: 28px;
    font-size: 1.05rem;
    line-height: 1.6;
  }
`;

const FeatureList = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 32px;

  li {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.95rem;
    color: ${({ theme }) => theme.colors.text};
  }

  li::before {
    content: '✓';
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primaryLight};
    color: ${({ theme }) => theme.colors.primary};
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: 700;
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
  const [selectedMode, setSelectedMode] = useState('Video');
  const [isBooked, setIsBooked] = useState(false);

  const handleBook = () => {
    setIsBooked(true);
    setTimeout(() => {
      setIsBooked(false);
    }, 3000);
  };

  const getPrice = () => {
    switch (selectedMode) {
      case 'Video': return '$49';
      case 'Audio': return '$35';
      case 'Chat': return '$20';
      default: return '$49';
    }
  };

  return (
    <Section>
      <Container>
        <SectionHeading style={{ marginBottom: '64px' }}>
          <span>Consultation Channels</span>
          <h2>Patients can consult with healthcare providers from the comfort of their homes</h2>
          <p>Eliminating travel time and costs, and reducing waiting times for everyone.</p>
        </SectionHeading>

        <Grid>
          <TerminalCard>
            <div>
              <TerminalHeader>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }} />
                  <span>Medicare Hub Live</span>
                </div>
                <span style={{ color: '#94a3b8' }}>Secure Encryption AES-256</span>
              </TerminalHeader>

              <ActiveConsultantInfo>
                <div className="avatar">EC</div>
                <div className="details">
                  <span className="name">Dr. Emma Chen</span>
                  <span className="role">Primary Care Physician &bull; Online</span>
                </div>
              </ActiveConsultantInfo>

              <div style={{ margin: '24px 0 12px', fontSize: '0.8rem', color: '#94a3b8', fontWeight: 600 }}>
                Select Consultation Channel:
              </div>

              <ModeGrid>
                <ModeBtn $active={selectedMode === 'Video'} onClick={() => setSelectedMode('Video')}>
                  <span style={{ fontSize: '1.2rem' }}>📹</span>
                  <span>Video Call</span>
                </ModeBtn>
                <ModeBtn $active={selectedMode === 'Audio'} onClick={() => setSelectedMode('Audio')}>
                  <span style={{ fontSize: '1.2rem' }}>📞</span>
                  <span>Audio Call</span>
                </ModeBtn>
                <ModeBtn $active={selectedMode === 'Chat'} onClick={() => setSelectedMode('Chat')}>
                  <span style={{ fontSize: '1.2rem' }}>💬</span>
                  <span>Secure Chat</span>
                </ModeBtn>
              </ModeGrid>
            </div>

            <BookingResult>
              <div>
                <span style={{ display: 'block', fontSize: '0.7rem', color: '#94a3b8' }}>Session Rate</span>
                <span className="price">{getPrice()} <span style={{ fontSize: '0.7rem', fontWeight: 500, color: '#94a3b8' }}>/ consult</span></span>
              </div>
              <PrimaryButton onClick={handleBook} style={{ padding: '10px 20px', fontSize: '0.85rem' }}>
                {isBooked ? '✓ Reserved!' : 'Confirm Session'}
              </PrimaryButton>
            </BookingResult>
          </TerminalCard>

          <Copy>
            <span
              style={{
                color: '#7C5CFC',
                fontWeight: 700,
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                display: 'block',
                marginBottom: '12px',
              }}
            >
              Medicare Features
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
