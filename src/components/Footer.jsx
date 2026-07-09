import styled from 'styled-components';
import { Container } from './ui/Container';
import { PrimaryButton, GhostButton } from './ui/Button';

const Wrap = styled.footer`
  background: ${({ theme }) => theme.colors.dark};
  color: rgba(255, 255, 255, 0.7);
  padding: 72px 0 32px;
`;

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 24px;
  padding-bottom: 48px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 48px;

  h2 {
    color: #fff;
    font-size: clamp(1.5rem, 3vw, 2rem);
  }
`;

const TopActions = styled.div`
  display: flex;
  gap: 12px;
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: 1.4fr repeat(4, 1fr);
  gap: 32px;
  margin-bottom: 48px;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  font-family: ${({ theme }) => theme.font.heading};
  font-weight: 800;
  font-size: 1.2rem;
  margin-bottom: 14px;

  span {
    width: 10px;
    height: 10px;
    border-radius: 3px;
    background: ${({ theme }) => theme.colors.primary};
    display: inline-block;
  }
`;

const NewsForm = styled.form`
  display: flex;
  gap: 8px;
  margin-top: 18px;
  max-width: 320px;

  input {
    flex: 1;
    padding: 10px 14px;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.15);
    background: rgba(255, 255, 255, 0.06);
    color: #fff;
    font-size: 0.85rem;
  }

  input::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  button {
    padding: 10px 16px;
    border-radius: 8px;
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
    font-weight: 600;
    font-size: 0.85rem;
    white-space: nowrap;
    transition: background 0.2s ease;
  }

  button:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
  }
`;

const Col = styled.div`
  h4 {
    color: #fff;
    font-size: 0.9rem;
    margin-bottom: 16px;
  }

  ul li {
    margin-bottom: 10px;
  }

  ul li a {
    font-size: 0.86rem;
    transition: color 0.2s ease;
  }

  ul li a:hover {
    color: #fff;
  }
`;

const Bottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 0.8rem;

  .socials {
    display: flex;
    gap: 10px;
  }

  .socials span {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s ease;
  }

  .socials span:hover {
    background: ${({ theme }) => theme.colors.primary};
  }
`;

const FOOTER_COLUMNS = [
  { title: 'Company', links: ['About Us', 'Careers', 'Our Blog', 'Press'] },
  { title: 'Features', links: ['Booking', 'Messaging', 'Dashboard', 'Prescriptions'] },
  { title: 'Solutions', links: ['For Clinics', 'For Hospitals', 'For Patients'] },
  { title: 'For Accountants', links: ['Reports', 'Billing', 'Integrations'] },
];

function Footer() {
  return (
    <Wrap>
      <Container>
        <Top>
          <h2>Let&apos;s Connect with us</h2>
          <TopActions>
            <GhostButton style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.2)' }}>
              Get Started
            </GhostButton>
            <PrimaryButton>Contact Us</PrimaryButton>
          </TopActions>
        </Top>

        <Columns>
          <div>
            <Brand>
              <span aria-hidden="true" />
              Medicare
            </Brand>
            <p style={{ fontSize: '0.86rem', maxWidth: '260px' }}>
              Subscribe to our newsletter for updates on new features and releases.
            </p>
            <NewsForm onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" aria-label="Newsletter email" />
              <button type="submit">Subscribe</button>
            </NewsForm>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <Col key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#footer">{l}</a>
                  </li>
                ))}
              </ul>
            </Col>
          ))}
        </Columns>

        <Bottom>
          <span>© {new Date().getFullYear()} Medicare. All rights reserved.</span>
          <div className="socials" aria-hidden="true">
            <span>f</span>
            <span>x</span>
            <span>in</span>
            <span>ig</span>
          </div>
        </Bottom>
      </Container>
    </Wrap>
  );
}

export default Footer;
