# MacroGo (app) - rodar no Expo Go (Android)

Este projeto usa o **Expo SDK 58** (veja a secao no fim).

## 1. Expo Go compativel
1. Desinstale o Expo Go atual do celular.
2. Abra **expo.dev/go** no navegador do celular, escolha **SDK 54** e baixe o APK.
3. Instale (permita instalar de fontes desconhecidas se pedir).

## 2. Rodar
```bash
npm install
npm start
```
- PC e celular no **mesmo Wi-Fi** (nao use rede de convidados). Escaneie o QR Code pelo Expo Go.
- Se nao conectar (firewall/roteador): `npx expo login` e depois `npm run tunnel`.
- No Windows, deixe a rede como **Privada**.

## 3. Servidor
A URL da API fica em `src/constants/config.js` (`PROD_URL`).
O plano gratuito do Render dorme apos ~15 min sem uso: a 1a abertura pode levar ate 1 minuto.
O app ja "acorda" o servidor ao abrir. Para manter acordado, use um monitor (UptimeRobot) em `/api/login/`.

## 4. Gerar APK (sem Expo Go)
```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

## Novidades
- Login persistente: o app entra direto se ja houver sessao salva (so pede login de novo se voce sair pelo Perfil).
- Agua: modo **Remover** para corrigir lancamentos errados (nunca fica abaixo de 0).
- Metas congeladas: mudar metas (macros, treino, agua, peso) so vale de hoje em diante. Dias passados mantem as metas da epoca e o Treino/Cardio deles nao pode ser alterado.
- Nome "MacroGo", icone e splash novos (icone/nome aparecem no APK; o Expo Go usa o proprio icone).
- Puxar para baixo na Home atualiza os dados.

## SDK 58 (este projeto)
Este projeto esta configurado para o **Expo SDK 58** (Expo Go atualizado da Play Store).
Na primeira vez, na pasta do projeto, rode (nesta ordem):
```bash
npx expo install expo@^58.0.0 --fix
npx expo install react-native-worklets expo-font
npx expo-doctor@latest
npm start
```
O primeiro comando troca todas as dependencias pelas versoes do SDK 58.

## Instalacao (SDK 58) - se der erro de dependencia
O `package.json` ja esta com as versoes do SDK 58 e o `.npmrc` ignora o conflito de peer dependency do npm.
```bash
rmdir /s /q node_modules
del package-lock.json
npm install
npx expo install --check
npx expo start -c
```
