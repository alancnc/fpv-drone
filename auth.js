// ============================================================
// CENTINELA — Módulo de autenticación compartido
// Requiere que ANTES se hayan cargado:
//   - firebase-app-compat.js
//   - firebase-auth-compat.js
//   - firebase-database-compat.js
//   - firebase-config.js  (define FIREBASE_CONFIG)
// ============================================================

(function (global) {
  'use strict';

  // Inicializar la app una sola vez (evita "duplicate app")
  if (!firebase.apps || !firebase.apps.length) {
    firebase.initializeApp(FIREBASE_CONFIG);
  }

  const auth = firebase.auth();
  const db = firebase.database();

  const CENTINELA = {
    auth,
    db,

    // Usuario actual (o null)
    currentUser() {
      return auth.currentUser;
    },

    // Registro con email + password
    async register(email, password) {
      const cred = await auth.createUserWithEmailAndPassword(email, password);
      return cred.user;
    },

    // Login con email + password
    async login(email, password) {
      const cred = await auth.signInWithEmailAndPassword(email, password);
      return cred.user;
    },

    // Cerrar sesión
    async logout() {
      await auth.signOut();
      try { localStorage.removeItem('centinela_demo'); } catch (e) {}
    },

    // ¿Está en modo demo (sin cuenta)?
    isDemo() {
      try { return localStorage.getItem('centinela_demo') === '1'; } catch (e) { return false; }
    },

    enterDemo() {
      try { localStorage.setItem('centinela_demo', '1'); } catch (e) {}
    },

    // Espera a conocer el estado de sesión. Devuelve el user (o null).
    onReady(callback) {
      const unsub = auth.onAuthStateChanged((user) => {
        callback(user);
      });
      return unsub;
    },

    // Protege una página: si no hay sesión ni demo, redirige al login.
    guard(onAuthed) {
      auth.onAuthStateChanged((user) => {
        if (user) {
          onAuthed(user, false);
        } else if (CENTINELA.isDemo()) {
          onAuthed(null, true);
        } else {
          location.href = 'login.html';
        }
      });
    },

    // Traduce códigos de error de Firebase a español legible
    errorText(err) {
      const code = (err && err.code) || '';
      const map = {
        'auth/invalid-email': 'El email no es válido.',
        'auth/user-disabled': 'Esta cuenta fue deshabilitada.',
        'auth/user-not-found': 'No existe una cuenta con ese email.',
        'auth/wrong-password': 'Contraseña incorrecta.',
        'auth/invalid-credential': 'Email o contraseña incorrectos.',
        'auth/email-already-in-use': 'Ya existe una cuenta con ese email.',
        'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
        'auth/too-many-requests': 'Demasiados intentos. Esperá unos minutos.',
        'auth/operation-not-allowed': 'FALTA ACTIVAR el proveedor Email/Password en la consola de Firebase (Authentication → Sign-in method).',
        'auth/configuration-not-found': 'FALTA ACTIVAR Authentication en la consola de Firebase.',
        'auth/network-request-failed': 'Sin conexión a internet.'
      };
      return map[code] || (err && err.message) || 'Error desconocido.';
    }
  };

  global.CENTINELA = CENTINELA;
})(window);
