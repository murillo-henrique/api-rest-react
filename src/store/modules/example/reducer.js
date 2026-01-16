import * as types from '../types';

const initialState = {
  botaoClicado: false,
};

export default function (state = initialState, action) {
  switch (action.type) {
    case types.BUTTON_CLICK_SUCCESS: {
      console.log('Success BUTTON_CLICK...');

      const newState = { ...state };
      newState.botaoClicado = !newState.botaoClicado;
      return newState;
    }

    case types.BUTTON_CLICK_REQUEST: {
      console.log('Requesting BUTTON_CLICK...');

      return state;
    }

    case types.BUTTON_CLICK_FAILURE: {
      console.log('Failure BUTTON_CLICK...');

      return state;
    }

    default: {
      return state;
    }
  }
}
