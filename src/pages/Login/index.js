import React from 'react';
import { useDispatch } from 'react-redux';

import { Container } from '../../styles/Global';
import { Title, Paragraph } from './styled';

import * as exampleActions from '../../store/modules/example/actions';

export default function Login() {
  const dispatch = useDispatch();

  function handleClick(event) {
    event.preventDefault();

    dispatch(exampleActions.buttonClickRequest());
  }

  return (
    <>
      <Container>
        <Title>
          Login
          <small>Niggas in Paris</small>
        </Title>
        <Paragraph>Lorem 5</Paragraph>
        <button type="button" onClick={handleClick}>
          Enviar
        </button>
      </Container>
    </>
  );
}
