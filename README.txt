SantLume - Baralho com capa fixa

Regras implementadas:
- A capa fica sempre antes da primeira carta.
- A capa não entra na contagem do deck.
- O deck principal usa apenas as 100 cartas day_0 até night_99.
- Ao finalizar as 100 cartas, o fluxo volta para a capa e abre o popup +18 novamente.
- O popup do Instagram aparece nas posições 12, 24, 36, 48, 60, 72, 84 e 96.
- As cartas são embaralhadas sem repetir até finalizar o ciclo.

Para alterar o Instagram:
Abra script.js e troque:
const instagramUrl = "https://instagram.com/seuperfil";
