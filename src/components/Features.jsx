import { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { Container, Section, SectionHeading } from './ui/Container';
import { PrimaryButton } from './ui/Button';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
  margin-bottom: 32px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: 24px;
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
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${({ theme }) => theme.shadow.hover};
  }

  h3 {
    font-size: 1.25rem;
    margin: 16px 0 8px;
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.95rem;
    line-height: 1.5;
    margin-bottom: 16px;
  }
`;

const Badge = styled.span`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.primaryLight};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  align-self: flex-start;
`;

const MockFrame = styled.div`
  margin-top: 16px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 18px;
  min-height: 168px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(20, 20, 40, 0.04);
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const CTACard = styled(Card)`
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;

  h3 {
    color: #fff;
  }

  p {
    color: rgba(255, 255, 255, 0.85);
    margin-bottom: 20px;
  }

  button {
    align-self: flex-start;
  }
`;

// 1. Symptom Tracker Mini App
function SymptomTrackerMock() {
  const theme = useTheme();
  const [symptoms, setSymptoms] = useState([
    { name: 'Headache', active: true },
    { name: 'Fever', active: false },
    { name: 'Cough', active: false },
    { name: 'Fatigue', active: true },
  ]);

  const toggleSymptom = (index) => {
    setSymptoms(prev => prev.map((s, i) => i === index ? { ...s, active: !s.active } : s));
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: `1.5px solid ${theme.colors.border}`, paddingBottom: '6px' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: theme.colors.text }}>Symptom Logger</span>
        <span style={{ fontSize: '0.65rem', background: theme.colors.primaryLight, color: theme.colors.primary, padding: '2px 6px', borderRadius: '10px', fontWeight: 700 }}>Mobile App</span>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '6px 0' }}>
        {symptoms.map((s, idx) => (
          <button
            key={s.name}
            onClick={() => toggleSymptom(idx)}
            style={{
              padding: '6px 10px',
              borderRadius: '20px',
              fontSize: '0.72rem',
              fontWeight: 600,
              background: s.active ? theme.colors.primary : theme.colors.bgSoft,
              color: s.active ? '#FFF' : theme.colors.textMuted,
              border: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          >
            {s.name} {s.active ? '✓' : '+'}
          </button>
        ))}
      </div>
      <div style={{ fontSize: '0.65rem', color: theme.colors.textMuted, fontStyle: 'italic' }}>
        *Click components to toggle log status.
      </div>
    </div>
  );
}

// 2. Chat Mockup
function SecureChatMock() {
  const theme = useTheme();
  const [messages, setMessages] = useState([
    { text: 'Hi, how is your recovery going today?', isDoc: true },
    { text: 'Doing much better! The pain has subsided.', isDoc: false },
  ]);
  const [inputVal, setInputVal] = useState('');

  const sendMessage = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    setMessages(prev => [...prev, { text: inputVal, isDoc: false }]);
    setInputVal('');
    setTimeout(() => {
      setMessages(prev => [...prev, { text: "Excellent! Stay hydrated and take rest.", isDoc: true }]);
    }, 1200);
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', borderBottom: `1.5px solid ${theme.colors.border}`, paddingBottom: '6px' }}>
        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10B981' }}></div>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: theme.colors.text }}>Care Chat</span>
        <span style={{ fontSize: '0.65rem', color: '#10B981', marginLeft: 'auto', fontWeight: 600 }}>Active Now</span>
      </div>
      
      <div style={{ height: '76px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '6px', paddingRight: '2px' }}>
        {messages.map((m, idx) => (
          <div
            key={idx}
            style={{
              alignSelf: m.isDoc ? 'flex-start' : 'flex-end',
              background: m.isDoc ? theme.colors.bgSoft : theme.colors.primary,
              color: m.isDoc ? theme.colors.text : '#FFF',
              padding: '6px 10px',
              borderRadius: m.isDoc ? '10px 10px 10px 2px' : '10px 10px 2px 10px',
              fontSize: '0.7rem',
              maxWidth: '85%',
              lineHeight: '1.3',
            }}
          >
            {m.text}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} style={{ display: 'flex', gap: '4px' }}>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Send secure chat..."
          style={{
            flex: 1,
            padding: '5px 8px',
            border: `1px solid ${theme.colors.border}`,
            borderRadius: '8px',
            fontSize: '0.7rem',
            outline: 'none',
          }}
        />
        <button
          type="submit"
          style={{
            background: theme.colors.primary,
            color: '#FFF',
            padding: '4px 10px',
            borderRadius: '8px',
            fontSize: '0.7rem',
            fontWeight: 600,
            cursor: 'pointer',
            border: 'none',
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}

// 3. Health Vitals Dashboard Mockup
function VitalsDashboardMock() {
  const theme = useTheme();
  const [pulse, setPulse] = useState(72);
  const [activeTab, setActiveTab] = useState('Pulse');

  const triggerPulse = () => {
    setPulse(Math.floor(Math.random() * (78 - 68 + 1)) + 68);
  };

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <style>{`
        @keyframes heartbeat {
          0% { transform: scale(1); }
          100% { transform: scale(1.15); }
        }
      `}</style>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1.5px solid ${theme.colors.border}`, paddingBottom: '4px' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: theme.colors.text }}>Vitals Dashboard</span>
        <div style={{ display: 'flex', gap: '4px' }}>
          {['Pulse', 'BP'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                fontSize: '0.62rem',
                border: 'none',
                background: activeTab === tab ? theme.colors.primary : 'transparent',
                color: activeTab === tab ? '#FFF' : theme.colors.textMuted,
                padding: '2px 6px',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 600,
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'Pulse' ? (
        <div onClick={triggerPulse} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: theme.colors.pink, borderRadius: '12px', cursor: 'pointer' }}>
          <div>
            <span style={{ display: 'block', fontSize: '0.62rem', color: theme.colors.textMuted, fontWeight: 600 }}>Heart Rate</span>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: theme.colors.accentBlue }}>{pulse} <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>bpm</span></span>
          </div>
          <span style={{ fontSize: '1.6rem', animation: 'heartbeat 0.8s infinite alternate' }}>🧡</span>
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: theme.colors.primaryLight, borderRadius: '12px' }}>
          <div>
            <span style={{ display: 'block', fontSize: '0.62rem', color: theme.colors.textMuted, fontWeight: 600 }}>Blood Pressure</span>
            <span style={{ fontSize: '1.15rem', fontWeight: 800, color: theme.colors.primary }}>120 / 80 <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>mmHg</span></span>
          </div>
          <span style={{ fontSize: '0.68rem', background: '#FFF', padding: '3px 8px', borderRadius: '8px', color: theme.colors.accentMint, fontWeight: 700 }}>Normal</span>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.62rem', color: theme.colors.textMuted }}>
          <span>Sync Status</span>
          <span>94%</span>
        </div>
        <div style={{ width: '100%', height: '5px', background: theme.colors.bgSoft, borderRadius: '10px', overflow: 'hidden' }}>
          <div style={{ width: '94%', height: '100%', background: `linear-gradient(90deg, ${theme.colors.primary}, ${theme.colors.accentMint})`, borderRadius: '10px' }}></div>
        </div>
      </div>
    </div>
  );
}

// 4. Appointment Calendar Mockup
function CalendarBookingMock() {
  const theme = useTheme();
  const [selectedSlot, setSelectedSlot] = useState(null);
  const slots = ['09:30 AM', '11:00 AM', '02:30 PM', '04:00 PM'];

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1.5px solid ${theme.colors.border}`, paddingBottom: '4px' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color: theme.colors.text }}>Select Time Slot</span>
        <span style={{ fontSize: '0.68rem', color: theme.colors.primary, fontWeight: 700 }}>Today</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
        {slots.map(slot => {
          const isSelected = selectedSlot === slot;
          return (
            <button
              key={slot}
              onClick={() => setSelectedSlot(slot)}
              style={{
                padding: '6px 8px',
                fontSize: '0.68rem',
                fontWeight: 600,
                borderRadius: '8px',
                border: isSelected ? `1.5px solid ${theme.colors.primary}` : `1px solid ${theme.colors.border}`,
                background: isSelected ? theme.colors.primaryLight : '#FFF',
                color: isSelected ? theme.colors.primary : theme.colors.text,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              {slot}
            </button>
          );
        })}
      </div>

      {selectedSlot ? (
        <div style={{ fontSize: '0.68rem', color: '#10B981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span>✓ Selected {selectedSlot}. Procced to Book!</span>
        </div>
      ) : (
        <div style={{ fontSize: '0.65rem', color: theme.colors.textMuted, fontStyle: 'italic' }}>
          *Select a slot to reserve your booking.
        </div>
      )}
    </div>
  );
}

const FEATURES = [
  {
    icon: '📱',
    title: 'Mobile Health Apps',
    desc: 'Tools for patients to track symptoms, medications, and appointments on the go.',
  },
  {
    icon: '🔒',
    title: 'Secure Messaging Systems',
    desc: 'HIPAA-compliant platforms that let patients message their care team securely.',
  },
  {
    icon: '📊',
    title: 'Personal Health Dashboard',
    desc: 'Track vitals, medications, and appointments in one place, all in real time.',
  },
  {
    icon: '📅',
    title: 'Appointment Booking System',
    desc: 'Book, reschedule, or cancel appointments with a few taps, no phone calls needed.',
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
  const getMockup = (title) => {
    switch (title) {
      case 'Mobile Health Apps':
        return <SymptomTrackerMock />;
      case 'Secure Messaging Systems':
        return <SecureChatMock />;
      case 'Personal Health Dashboard':
        return <VitalsDashboardMock />;
      case 'Appointment Booking System':
        return <CalendarBookingMock />;
      default:
        return null;
    }
  };

  return (
    <Section id="services">
      <Container>
        <SectionHeading>
          <span>Benefits & Features</span>
          <h2>Discover Our Benefits &amp; Features</h2>
        </SectionHeading>

        <Grid>
          {FEATURES.map((f) => (
            <Card key={f.title}>
              <div>
                <Badge aria-hidden="true">{f.icon}</Badge>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
              <MockFrame>{getMockup(f.title)}</MockFrame>
            </Card>
          ))}
        </Grid>

        <TripleGrid>
          {TRIPLE.map((f) => (
            <Card key={f.title}>
              <div>
                <Badge aria-hidden="true">{f.icon}</Badge>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            </Card>
          ))}
          <CTACard>
            <h3>Explore our more amazing services</h3>
            <p>See everything Medicare has to offer for your care team.</p>
            <PrimaryButton style={{ background: '#fff', color: '#008069', boxShadow: 'none' }}>
              Explore Now →
            </PrimaryButton>
          </CTACard>
        </TripleGrid>
      </Container>
    </Section>
  );
}

export default Features;
