# Template pro vytváření stránek do aplikace workfinder

## Jak začít

    git clone "this repository"

přejdi do naklonované složky a spusť:

    npm install

poté spusť web server (např. pomocí live serveru) a můžeš začít pracovat

<br/>

## Příkazy pro CSS

Pro compile CSS:

    npm run css:build

Pro automaticky compile CSS:

    npm run css:watch

<br/>

## Kam psát css

css piš do složky src a souboru **app-inner.css**

kdybys chtěl vytvořit další soubory, stačí je také importovat v src/main.css jako jsou importované ty ostatní

default css nastavení najdeš ve složce src/base, v souborech **reset.css, app.css, app-layout.css**

<br/>

## Kam psát JS

JS můžeš psát do souboru index.js
