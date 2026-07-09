import styled, { css } from 'styled-components';

const base = css`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 26px;
  border-radius: ${({ theme }) => theme.radius.pill};
  font-weight: 600;
  font-size: 0.95rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const PrimaryButton = styled.button`
  ${base}
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  box-shadow: 0 8px 20px rgba(124, 92, 252, 0.35);

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    box-shadow: 0 12px 26px rgba(124, 92, 252, 0.45);
  }
`;

export const GhostButton = styled.button`
  ${base}
  background: transparent;
  color: ${({ theme }) => theme.colors.text};
  border: 1.5px solid ${({ theme }) => theme.colors.border};

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const DarkButton = styled.button`
  ${base}
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.text};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryLight};
  }
`;

export const IconCircle = styled.span`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
`;
