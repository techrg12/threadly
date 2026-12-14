import type { ReactNode } from "react";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface LayoutProps {
  children: ReactNode;
}

export interface Props {
  children: React.ReactNode
}

export interface colorProps {
  color: string;
  selected: boolean;
  onClick: () => void;
}
export interface ButtonProps {
  className?: string;
  type: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
  title: string | number | React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void | string;
}

export interface InputProps {
  name?: string;
  type?: string;
  className?: string;
  placeholder?: string;
  hasPreIcon?: boolean;
  value?: string;
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface Size {
  size: string;
  selected: boolean;
  onClick: () => void;
}

export interface StarRatingProps {
  rating: number
  maxstars?: number
  showRating?: boolean
}

export interface AuthBannerProps {
  usePage?: string;
}

export interface CheckBoxProps {
  checked?: boolean,
  name: string,
  error?: string,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  className?: string
}

export interface PageTransitionProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties
}