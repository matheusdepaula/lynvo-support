# Lynvo Support

Página pública de suporte do Lynvo, com a identidade visual do [site oficial](https://matheusdepaula.github.io/lynvo/).

## Páginas

- `index.html`: inglês.
- `pt-br.html`: português brasileiro.
- `es.html`: espanhol.

Os endereços existentes são mantidos. Os textos e as informações de suporte foram preservados na atualização visual.

## Manutenção

O site é estático, sem dependências de build. Edite os arquivos HTML diretamente. Estilos, comportamento de tema, ícones e Nunito estão em `assets/`; a licença OFL da fonte está incluída.

A entrada pela raiz escolhe português quando a preferência principal do navegador é português, ou usa uma escolha manual salva. Links diretos para arquivos de idioma mantêm a língua indicada. O seletor também funciona sem JavaScript.

O tema segue o sistema até uma escolha manual. As preferências usam `lynvo-language` e `lynvo-theme`, compartilhadas com o site oficial no mesmo domínio. Com armazenamento bloqueado, os controles continuam funcionando durante a visita.

Para uma prévia local, execute `python3 -m http.server 8177 --bind 127.0.0.1` nesta pasta e abra [localhost](http://127.0.0.1:8177/). Confira celular e desktop, claro e escuro, idiomas e navegação por teclado antes de publicar.

A publicação usa os arquivos estáticos da raiz. Preserve a configuração existente do GitHub Pages e todos os arquivos de idioma.
