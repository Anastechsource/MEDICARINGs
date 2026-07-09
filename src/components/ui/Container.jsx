import styled from 'styled-components';

export const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: 0 20px;
  }
`;

export const Section = styled.section`
  padding: ${({ $tight }) => ($tight ? '48px 0' : '96px 0')};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ $tight }) => ($tight ? '32px 0' : '64px 0')};
  }
`;

export const SectionHeading = styled.div`
  text-align: center;
  max-width: 620px;
  margin: 0 auto 56px;

  span {
    display: inline-block;
    color: ${({ theme }) => theme.colors.primary};
    font-weight: 600;
    font-size: 0.85rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-bottom: 12px;
  }

  h2 {
    font-size: clamp(1.6rem, 3vw, 2.4rem);
    color: ${({ theme }) => theme.colors.text};
  }

  p {
    margin-top: 14px;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    margin-bottom: 36px;
  }
`;
