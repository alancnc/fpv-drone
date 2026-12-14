# CENTINELA — Puesta en marcha y guía de venta

Esta guía te deja el sistema **listo para mostrar y vender**. Son ~10 minutos de
configuración en Firebase (una sola vez).

---

## PASO 1 — Activar Authentication (login de clientes)

Sin esto, el login da error (modo DEMO igual funciona, pero las cuentas no).

1. Entrá a la consola: https://console.firebase.google.com/
2. Elegí el proyecto **fpv-drone-b6ecc**
3. Menú izquierdo → **Build → Authentication** → botón **Get started**
4. Pestaña **Sign-in method** → **Email/Password** → **Enable** → **Save**

✅ Listo. Ahora `login.html` permite crear cuentas y entrar.

---

## PASO 2 — Reglas de la base de datos

El sistema necesita dos cosas:
- `rooms/*` → accesible para la señalización WebRTC (video/GPS en vivo).
- `users/{uid}/*` → privado por cuenta (las unidades de cada cliente).

En la consola → **Build → Realtime Database → Rules**, pegá esto y **Publish**:

```json
{
  "rules": {
    "rooms": {
      ".read": true,
      ".write": true
    },
    "users": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

> ⚠️ **Nota de seguridad (para después):** `rooms` queda abierto porque el
> dispositivo de campo publica sin login. Para un cliente real conviene mover la
> señalización a rooms con token/expiración. Para demos y primeros clientes, esto
> alcanza. Está anotado como mejora de Fase 2.

---

## PASO 3 — Verificar que GitHub Pages está activo

1. https://github.com/alancnc/fpv-drone → **Settings → Pages**
2. Source: **Deploy from a branch** · Branch: **main** · carpeta **/(root)**
3. La URL queda en: **https://alancnc.github.io/fpv-drone/**

---

## PASO 4 — Prueba operativa completa

```
[ ] 1. Abrí https://alancnc.github.io/fpv-drone/ en la PC
[ ] 2. Entrá a "INGRESAR A LA CENTRAL" → creá una cuenta de prueba
[ ] 3. En la central: + AGREGAR UNIDAD → nombre "Prueba 1" → GENERAR ROOM ID → AGREGAR
[ ] 4. Copiá el link del dispositivo (botón 🔗 de la unidad)
[ ] 5. Abrí ese link en el celular → INICIAR TRANSMISIÓN → aceptá cámara y GPS
[ ] 6. En la central: el recuadro muestra video EN VIVO + el marcador en el mapa
[ ] 7. Tocá ● (grabar) en la unidad → esperá 10s → ■ → se descarga el .webm
[ ] 8. Agregá una 2da unidad con otro celular → se ven las dos a la vez
[ ] 9. Cerrá el celular → la unidad pasa a OFFLINE → reabrí → reconecta solo
```

---

## GUÍA DE DEMO PARA UN CLIENTE (campo / seguridad privada)

**Objetivo:** que en 5 minutos vea el valor sin que tengas que explicar tecnología.

1. **Antes de la reunión:** creá una cuenta y dejá 1-2 unidades cargadas.
2. **En vivo, mostrale:**
   - Abrís la central en tu notebook (pantalla grande).
   - Le das tu celular con la UNIDAD ya transmitiendo → lo mueve por el lugar.
   - Él ve su propio movimiento en vivo + el punto moviéndose en el mapa.
   - Apretás GRABAR → le mostrás que queda el archivo de evidencia.
3. **El cierre:** "Esto mismo, con una cámara fija o un drone, cubre tu
   perímetro/campo/obra las 24 h, y vos lo ves desde cualquier lado."

**A quién venderle primero (los que pagan sin licitación):**
- Campos / agro (perímetro, hacienda, intrusos)
- Obras y depósitos (vigilancia nocturna)
- Seguridad privada (rondas, eventos)
- Countries / consorcios

**Modelo de cobro sugerido:** abono mensual por central + por cantidad de unidades.
Arrancá con **1 cliente piloto gratis** a cambio de usarlo como caso real.

---

## Qué viene en FASE 2 (próximos desarrollos)

- 🔔 Detección con IA (persona / vehículo / intruso) sobre el video
- 🔐 Señalización segura por token (cerrar `rooms`)
- 👥 Roles (admin / operador) y multi-usuario por empresa
- 📹 Grabación continua en la nube (no solo local)
- 📊 Historial de recorridos y reportes por unidad
