import styled from 'styled-components';
import { Container } from './ui/Container';
import { PrimaryButton, GhostButton, IconCircle } from './ui/Button';

const Wrap = styled.section`
  background: linear-gradient(135deg, #fdeef1 0%, #f3eefd 55%, #ece6fb 100%);
  padding: 64px 0 40px;
`;

const Grid = styled(Container)`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 40px;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
    text-align: center;
  }
`;

const Copy = styled.div`
  h1 {
    font-size: clamp(2.2rem, 4.5vw, 3.4rem);
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 20px;
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    max-width: 480px;
    margin-bottom: 30px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    p {
      margin-left: auto;
      margin-right: auto;
    }
  }
`;

const CTARow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    justify-content: center;
  }
`;

const AvatarStack = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 40px;

  .stack {
    display: flex;
  }

  .stack span {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    border: 2px solid #fff;
    margin-left: -12px;
    background: ${({ theme }) => theme.colors.primaryLight};
  }

  .stack span:first-child {
    margin-left: 0;
  }

  small {
    display: block;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.8rem;
  }

  strong {
    font-size: 0.95rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    justify-content: center;
  }
`;

const Visual = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
`;

const PortraitCard = styled.div`
  width: 100%;
  max-width: 380px;
  aspect-ratio: 4 / 5;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: linear-gradient(160deg, #d9c9fb 0%, #b9a4f2 100%);
  position: relative;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadow.card};

  svg {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 78%;
  }
`;

const FloatCard = styled.div`
  position: absolute;
  background: #fff;
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.hover};
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.85rem;
  font-weight: 600;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

const ChatCard = styled(FloatCard)`
  top: 12%;
  left: -6%;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    left: 4%;
  }
`;

const CallCard = styled(FloatCard)`
  bottom: 8%;
  right: -4%;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    right: 4%;
  }
`;

function Hero() {
  return (
    <Wrap id="home">
      <Grid>
        <Copy>
          <h1>Get Premium medical care for your best health</h1>
          <p>
            Consult with expert doctors, manage prescriptions, and book appointments
            all in one place &mdash; on any device, at any time.
          </p>
          <CTARow>
            <PrimaryButton>
              Book a Session <span aria-hidden="true">→</span>
            </PrimaryButton>
            <GhostButton>Learn more</GhostButton>
          </CTARow>
          <AvatarStack>
            <div className="stack" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div>
              <strong>Happy Customers</strong>
              <small>Trusted by 12,000+ patients</small>
            </div>
          </AvatarStack>
        </Copy>

        <Visual>
          <PortraitCard>
            <svg viewBox="0 0 200 220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="100" cy="70" r="45" fill="#fff" opacity="0.9" />
              <path
                d="M30 220C30 160 60 130 100 130C140 130 170 160 170 220H30Z"
                fill="#fff"
                opacity="0.9"
              />
              <rect x="80" y="95" width="40" height="40" rx="12" fill="#7C5CFC" opacity="0.5" />
            </svg>
          </PortraitCard>

          <ChatCard>
            <IconCircle style={{ background: '#EFEAFF', color: '#7C5CFC' }}>💬</IconCircle>
            Medicare Assistant
          </ChatCard>

          <CallCard>
            <IconCircle>📞</IconCircle>
            Calling Dr. Sofia...
          </CallCard>
        </Visual>
      </Grid>
    </Wrap>
  );
}

export default Hero;
