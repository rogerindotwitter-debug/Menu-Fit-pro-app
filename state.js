import mitt from 'mitt';

const emitter = mitt();

const persisted = JSON.parse(localStorage.getItem('mfp_user') || 'null');

export const state = {
  user: persisted || { authenticated: false, isPro: false, name: null, email: null },
};

export function setUser(next){
  state.user = { ...state.user, ...next };
  localStorage.setItem('mfp_user', JSON.stringify(state.user));
  emitter.emit('user:change', state.user);
}

export function onUserChange(cb){
  emitter.on('user:change', cb);
  return () => emitter.off('user:change', cb);
}

export function signOut(){
  setUser({ authenticated:false, isPro:false, name:null, email:null });
}

