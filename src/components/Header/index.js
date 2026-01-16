import React from 'react';

import { useSelector } from 'react-redux';

import { Link } from 'react-router';
import { FaHome, FaUserAlt, FaSignInAlt } from 'react-icons/fa';

import { Nav } from './styled';

export default function Header() {
  const botaoClicado = useSelector((state) => state.example.botaoClicado);

  return (
    <>
      <Nav>
        <Link to="/">
          <FaHome size={24} />
        </Link>
        <Link to="/login">
          <FaUserAlt size={24} />
        </Link>
        <Link to="/out">
          <FaSignInAlt size={24} />
        </Link>
        {botaoClicado ? 'Clicado' : 'Não clicado'}
      </Nav>
    </>
  );
}
