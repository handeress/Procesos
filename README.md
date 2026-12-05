# Procesos

Catálogo de cómo se hace cada actividad de obra o taller: pasos en orden, quién, dónde, materiales, herramientas, días, dependencias y qué pedir a tiempo.

## Estado: F0 (05/12/2026)
Visor de muestra, solo lectura, con 5 procesos de Suesca (datos en `datos.js`) y dos variantes de interfaz:
- **Línea:** pasos en una línea vertical; se tocan para ver materiales, herramientas y nota.
- **Tablero:** pasos agrupados en Preparar y pedir / Taller / Obra, en tarjetas.

"Empiezo el" calcula las fechas de cada paso y de "Pedir a tiempo" (días calendario).

## Plan
- F0: muestra y 2 variantes → control 1: ¿describe cómo trabaja Andrés? ¿qué sobra?
- F1: visor en el celular con datos en Bitacora-datos/procesos, carga desde el chat, uso.js. 2 semanas → control 2: ¿se abrió en obra o en el taller?
- F2: escribir o dictar pasos, reordenar, enlace a Gestión (materiales) y al inventario (herramientas).
- F3: "Usar en obra": genera la lista de la obra con fechas de pedido → control 3: ¿algo llegó tarde?
- F4: rendimientos reales desde la obra; Presupuestos lee la receta (un solo APU).

Relación con las otras apps: Procesos = cómo se hace · Gestión = cuánto cuesta y a quién se compra · Presupuestos = cuánto vale este proyecto · Bitácora/Listas = qué se hace hoy en obra.
