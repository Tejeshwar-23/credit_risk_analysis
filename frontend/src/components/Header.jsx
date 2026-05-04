import React from 'react';
import { ShieldCheck } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <ShieldCheck size={28} color="var(--primary)" />
      <h1>Credit Risk Analysis System</h1>
    </header>
  );
};

export default Header;
