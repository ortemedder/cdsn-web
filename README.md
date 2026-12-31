# CDSN · web del BGS de Caballeros de Sion

Página con el estado de la facción **Caballeros de Sion** en Elite Dangerous: sistemas, influencia,
alertas, conflictos, facciones, tick, visitas, Powerplay, zonas de conflicto, portanaves y gráficos (visitas por día, mapa de horas, influencia, saltos, felicidad y conflictos).

- Lee `faccion.json` del repositorio [ortemedder/cdsn-datos](https://github.com/ortemedder/cdsn-datos),
  que sube cada 15 min el escucha de EDDN.
- Es una sola página (`index.html`), sin servidor: se publica con GitHub Pages.
- La pestaña **Anarquías** lee `anarquicos.json` (cdsn-datos): anárquicos a ≤30 ly de cada sistema que controla CDSN, calculado una vez al día con EDSM.
- La pestaña **Evolución** lee `evolucion.json` (cdsn-datos): sistemas, controlados y alertas, un apunte por día, igual para todos.
- Se refresca sola cada 5 minutos. Tocando un sistema se ve todo su detalle.

Creado por CMDR ORTEM ED DER (ortemedder@gmail.com) con Claude.

## App en el móvil (Android)
Abre la web en **Chrome** y pulsa **Instalar app** (o menú ⋮ → *Añadir a pantalla de inicio*).
Se instala con el emblema de CDSN, se abre a pantalla completa y, sin conexión, enseña los últimos datos guardados.
