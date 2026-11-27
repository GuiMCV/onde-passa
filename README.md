# OndePassa

## Integrantes

- Euripedes Venancio Junior - RA: 2040482423017

- Fernando Jun Iogi - RA: 2040482423052

- Guilherme Mendes de Carvalho Vieira - RA: 2040482423008

- Thiago Luiz Dutra de Lima - RA: 2040482423038

## Como executar

### Backend

1. Acesse a pasta backend e instale as dependências:
    Comando: npm install

2. Crie uma conta gratuita no site https://www.themoviedb.org e acesse as configurações da conta na seção API, depois solicite uma chave para uso pessoal. Copie o valor do Token de Leitura da API(começa com 'eyJ').

3. Crie o arquivo .env dentro da pasta backend usando o arquivo .env.example como modelo e preencha a variável TMDB_TOKEN:
   
   TMDB_TOKEN=seu_token_de_leitura
   
4. Inicie o servidor em modo de desenvolvimento:

   Comando: npm run dev

### Aplicativo

1. Em outro terminal, acesse a pasta mobile e instale as dependências:

   Comando: npm install

2. Inicie o servidor do Expo para identificar o endereço IP do computador na rede:

   Comando: npx expo start

3. No terminal do Expo, localize a linha que começa com "exp://" (por exemplo, exp://192.168.0.12:8081) e copie o IP informado.

4. Abra o arquivo "mobile/src/utils/backendClient.js" e atualize a "baseURL" com esse IP mantendo a porta "3000" (por exemplo, http://192.168.0.12:3000).

5. Conecte o celular na mesma rede Wi-Fi do computador, abra o aplicativo Expo Go e leia o QR Code exibido no terminal.