import React, { useId } from 'react';
import { Link } from 'react-router-dom';
import './BrandLogo.css';

const BrandLogo = ({ size = 'md' }) => {
  const strokeId = useId();

  return (
    <Link
      to="/"
      className={`brand-signature-link brand-signature-link--${size}`}
      aria-label="Rijans Patoliya Home"
    >
      <span className="brand-signature-wrap">
        <span className="brand-signature-text">Rijans</span>
        <svg
          className="brand-signature-flourish"
          viewBox="0 0 100 10"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2 7.5C28 2.2 66 1.8 98 5.8"
            stroke={`url(#${strokeId})`}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id={strokeId}
              x1="0"
              y1="0"
              x2="100"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#c998a4" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ead6db" stopOpacity="0.85" />
            </linearGradient>
          </defs>
        </svg>
      </span>
    </Link>
  );
};

export default BrandLogo;
