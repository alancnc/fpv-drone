# CENTINELA — Vigilancia Aérea en Tiempo Real

Sistema de vigilancia **100% web** (sin instalaciones, sin servidor propio).
Convierte cualquier **celular, cámara o drone** en una unidad de vigilancia que
transmite **video en vivo + GPS** a una **central de monitoreo** centralizada.

**URL en producción:** https://alancnc.github.io/fpv-drone/

---

## Arquitectura

```
[UNIDAD DE CAMPO]            [FIREBASE]                 [CENTRAL / PC]
 celular/cámara/drone  ──►  Realtime DB (señalización)  ──►  central.html
   drone.html                      │                         (multi-unidad)
   · cámara trasera                │ WebRTC P2P directo       · grilla de video
   · GPS en vivo        ═══════════╪═══════════════════►      · mapa táctico
   · batería                       │  (video NO pasa          · grabación
                                   │   por el servidor)       · cuentas
```

- **Señalización:** Firebase Realtime Database
- **Video:** WebRTC peer-to-peer directo (baja latencia, no pasa por servidor)
- **GPS:** `watchPosition` → Firebase cada 1 s
- **Autenticación:** Firebase Auth (email/password)
- **Mapa:** Leaflet + OpenStreetMap (sin API key)
- **HTTPS:** lo provee GitHub Pages

---

## Archivos

| Archivo | Rol |
|---|---|
| `index.html` | Landing del producto + demo rápida |
| `login.html` | Acceso de clientes (login / registro) |
| `central.html` | **Central de monitoreo** multi-unidad (el producto) |
| `drone.html` | Unidad de campo (celular/cámara/drone) |
| `ground.html` | Estación individual a pantalla completa (1 unidad) |
| `auth.js` | Módulo de autenticación compartido |
| `firebase-config.js` | Configuración de Firebase |

---

## Funcionalidades (Fase 1)

- ✅ **Login de clientes** — cada cuenta guarda sus propias unidades
- ✅ **Central multi-unidad** — varias cámaras/drones en una sola pantalla
- ✅ **Mapa táctico** — posición GPS en tiempo real + recorrido de cada unidad
- ✅ **Grabación de video** — graba cualquier unidad y la descarga como `.webm`
- ✅ **Link por unidad** — generás el link y lo abrís en el dispositivo de campo
- ✅ **Modo DEMO** — probar sin cuenta (unidades guardadas localmente)
- ✅ **Reconexión automática** ante pérdida de señal

---

## Puesta en marcha

Ver **[PUESTA-EN-MARCHA.md](PUESTA-EN-MARCHA.md)** para:
1. Activar Firebase Authentication (email/password)
2. Configurar las reglas de la base de datos
3. Flujo de demo para mostrarle a un cliente

---

## Flujo de uso (con cuenta)

1. El operador entra a `login.html` y crea su cuenta.
2. En la **central**, toca **+ AGREGAR UNIDAD**, le pone nombre y genera el Room ID.
3. Copia el **link del dispositivo** y lo abre en el celular/cámara de campo.
4. En el dispositivo: **INICIAR TRANSMISIÓN**.
5. El video + GPS aparecen automáticamente en la central.
