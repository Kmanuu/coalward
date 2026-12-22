# Coalward

Tower defense para navegador: 5 mapas, 8 torres con ramas de mejora, jefe final y dos dificultades. En español e inglés, para ordenador y móvil en horizontal.

**[▶ Jugar ahora](https://kmanuu.github.io/coalward/)** (sin registro; la primera carga descarga unos 27 MB)

![Portada de Coalward](docs/portada.jpg)
![Una partida](docs/partida.jpg)

## Cómo está hecho

- **Phaser 3 y Vite.** La lógica del juego va a paso fijo y separada de la vista, así que se puede simular y probar sin abrir el navegador.
- **Datos en JSON.** Torres, enemigos, oleadas y mapas se ajustan sin tocar código.
- **Pruebas automáticas** de la lógica y de extremo a extremo con Playwright, y bots que juegan partidas para medir la dificultad.
- **Un solo archivo.** El arte, la música y las fuentes van dentro del `juego.js`; no hace peticiones externas.

## Mi papel

Lo dirigí con un equipo de agentes de IA (Claude Code): decidí qué construir, jugué cada versión, señalé lo que fallaba y decidí qué se publicaba. El código lo escribieron en su mayor parte los agentes.

Estuvo en CrazyGames en su fase de prueba (Basic Launch) en noviembre de 2026. No alcanzó los criterios para pasar a la publicación completa.

## Qué hay en este repositorio

Solo el juego compilado. El código fuente está en un repositorio privado porque incluye los dibujos originales, cuya licencia no permite redistribuirlos sueltos. Lo enseño encantado en una entrevista.

## Créditos

Arte basado en [Tiny Swords](https://pixelfrog-assets.itch.io/tiny-swords), de Pixel Frog, modificado para este juego. Música CC0 de OpenGameArt. Detalle completo en [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).

Manuel Laguna Prieto · [LinkedIn](https://www.linkedin.com/in/manuel-laguna-687518376) · [GitHub](https://github.com/Kmanuu)
