import styled, { useTheme } from 'styled-components';
import { Container } from './ui/Container';
import { PrimaryButton, GhostButton, IconCircle } from './ui/Button';

const Wrap = styled.section`
  background: ${({ theme }) => theme.gradients.hero};
  padding: 80px 0 64px;
  position: relative;
  overflow: hidden;
`;

const GlowBall = styled.div`
  position: absolute;
  width: ${({ $size }) => $size || '300px'};
  height: ${({ $size }) => $size || '300px'};
  border-radius: 50%;
  background: ${({ $color, theme }) => $color || theme.colors.glowPrimary};
  filter: blur(100px);
  z-index: 1;
  pointer-events: none;
  top: ${({ $top }) => $top || 'auto'};
  left: ${({ $left }) => $left || 'auto'};
  right: ${({ $right }) => $right || 'auto'};
  bottom: ${({ $bottom }) => $bottom || 'auto'};
`;

const Grid = styled(Container)`
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: 48px;
  position: relative;
  z-index: 2;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }
`;

const Copy = styled.div`
  h1 {
    font-size: clamp(2.4rem, 5vw, 3.6rem);
    color: ${({ theme }) => theme.colors.text};
    margin-bottom: 24px;
    letter-spacing: -0.02em;
    font-weight: 800;
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    max-width: 520px;
    font-size: 1.1rem;
    margin-bottom: 36px;
    line-height: 1.65;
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
  gap: 14px;
  margin-top: 48px;

  .stack {
    display: flex;
  }

  .stack img {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 3px solid #fff;
    margin-left: -14px;
    object-fit: cover;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  }

  .stack img:first-child {
    margin-left: 0;
  }

  small {
    display: block;
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.85rem;
  }

  strong {
    display: block;
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.text};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    justify-content: center;
  }
`;

const Visual = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  z-index: 2;
`;

const PortraitCard = styled.div`
  width: 100%;
  max-width: 380px;
  aspect-ratio: 4 / 5;
  border-radius: ${({ theme }) => theme.radius.lg};
  background: linear-gradient(160deg, #b2dfdb 0%, #004d40 100%);
  position: relative;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadow.card};
  border: 1px solid rgba(255, 255, 255, 0.3);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }

  &:hover img {
    transform: scale(1.06);
  }
`;

const FloatCard = styled.div`
  position: absolute;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(12px);
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.hover};
  padding: 14px 18px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.88rem;
  font-weight: 600;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.5);

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 24px 48px rgba(20, 20, 40, 0.15);
  }
`;

const ChatCard = styled(FloatCard)`
  top: 12%;
  left: -8%;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    left: 4%;
  }
`;

const CallCard = styled(FloatCard)`
  bottom: 8%;
  right: -6%;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.15);

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    right: 4%;
  }
`;

function Hero() {
  const theme = useTheme();

  return (
    <Wrap id="home">
      <GlowBall $size="450px" $top="-100px" $left="-100px" />
      <GlowBall $size="400px" $bottom="-100px" $right="-50px" $color={theme.colors.glowSecondary} />
      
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
              <img src="/patient_avatar_1.png" alt="Active Patient 1" />
              <img src="/patient_avatar_2.png" alt="Active Patient 2" />
              <img src="/patient_avatar_3.png" alt="Active Patient 3" />
            </div>
            <div>
              <strong>Happy Customers</strong>
              <small>Trusted by 12,000+ patients</small>
            </div>
          </AvatarStack>
        </Copy>

        <Visual>
          <PortraitCard>
            <img src="/hero_doctor.png" alt="Professional female doctor smiling" />
          </PortraitCard>

          <ChatCard>
            <IconCircle style={{ background: theme.colors.primaryLight, color: theme.colors.primary, fontSize: '1rem' }}>💬</IconCircle>
            Medicare Assistant
          </ChatCard>

          <CallCard>
            <IconCircle style={{ background: 'rgba(255, 255, 255, 0.2)', color: '#fff', fontSize: '1rem' }}>📞</IconCircle>
            Calling Dr. Sofia...
          </CallCard>
        </Visual>
      </Grid>
    </Wrap>
  );
}

export default Hero;
