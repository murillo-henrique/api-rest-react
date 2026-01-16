import { call, put, all, takeLatest } from 'redux-saga/effects';

import { toast } from 'react-toastify';

import * as types from '../types';
import * as actions from './actions';

const request = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 600);
  });

function* exampleRequest() {
  try {
    yield call(request);
    yield put(actions.buttonClickSuccess());
    toast.success('Success: ButtonClick Success');
  } catch {
    toast.error('Error: ButtonClick Error');
    yield put(actions.buttonClickFailure());
  }
}

export default all([takeLatest(types.BUTTON_CLICK_REQUEST, exampleRequest)]);
