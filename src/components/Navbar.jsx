import { useState } from 'react';
import styled from 'styled-components';
import { Container } from './ui/Container';
import { GhostButton, PrimaryButton } from './ui/Button';

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Inner = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 78px;
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: ${({ theme }) => theme.font.heading};
  font-weight: 800;
  font-size: 1.25rem;

  span {
    width: 12px;
    height: 12px;
    border-radius: 4px;
    background: ${({ theme }) => theme.colors.primary};
    display: inline-block;
  }
`;

const NavLinks = styled.nav`
  display: flex;
  gap: 36px;

  a {
    font-weight: 500;
    font-size: 0.95rem;
    color: ${({ theme }) => theme.colors.text};
    transition: color 0.2s ease;
  }

  a:hover {
    color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: ${({ $open }) => ($open ? 'flex' : 'none')};
    position: absolute;
    top: 78px;
    left: 0;
    right: 0;
    flex-direction: column;
    background: #fff;
    padding: 24px;
    gap: 20px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  button {
    padding: 10px 20px;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    a.signin {
      display: none;
    }
  }
`;

const MenuToggle = styled.button`
  display: none;
  background: none;
  font-size: 1.4rem;
  padding: 6px;

  @media (max-width: ${({ theme }) => theme.breakpoints.desktop}) {
    display: block;
  }
`;

const NAV_ITEMS = ['Home', 'About', 'Services', 'Blog'];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <Bar>
      <Inner>
        <Logo href="#home">
          <span aria-hidden="true" />
          Medicare
        </Logo>

        <NavLinks $open={open} aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>
              {item}
            </a>
          ))}
        </NavLinks>

        <Actions>
          <GhostButton as="a" href="#signin" className="signin">
            Sign In
          </GhostButton>
          <PrimaryButton as="a" href="#get-started">
            Get Started
          </PrimaryButton>
          <MenuToggle
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? '✕' : '☰'}
          </MenuToggle>
        </Actions>
      </Inner>
    </Bar>
  );
}

export default Navbar;
