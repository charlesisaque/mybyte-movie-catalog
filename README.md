# 🎬 MyByte Movie Catalog

Projeto desenvolvido para o desafio técnico da MyByte.

Aplicação de catálogo de filmes utilizando Next.js, TypeScript e Tailwind CSS.

## Tecnologias

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- React

## Funcionalidades

- Listagem de filmes em cards
- Layout responsivo
- Busca de filmes em tempo real
- Favoritar filmes pelo botão de coração
- Página de detalhes dinâmica `/filme/[id]`
- Botão para voltar à página inicial

## Processo de Desenvolvimento

### 1. Criação do Projeto

O projeto foi criado utilizando:

```bash
npx create-next-app@latest
```

Após a criação, foi verificado se o Next.js estava funcionando corretamente.

---

### 2. Organização do Projeto

Foram criadas as pastas:

```
components/
data/
types/
```

Para separar componentes, dados e tipagens.

---

### 3. Limpeza Inicial

Foram removidos os arquivos SVG padrões que vêm junto com o Next.js na pasta:

```
public/
```

---

### 4. Dados dos Filmes

Foi criado o arquivo:

```
data/movies.json
```

Com os filmes fornecidos no PDF do desafio.

As URLs das imagens foram adaptadas utilizando:

```
https://picsum.photos
```

---

### 5. Tipagem com TypeScript

Foi criado o arquivo:

```
types/movies.ts
```

Com a interface correspondente aos dados dos filmes.

Exemplo:

```ts
export interface Movie {
  id: number;
  titulo: string;
  ano: number;
  genero: string;
  imagem: string;
  sinopse: string;
}
```

---

### 6. Página Inicial

Foi criada a Home em:

```
src/app/page.tsx
```

Responsável por carregar e exibir os filmes.

---

### 7. Componente de Card

Foi criado:

```
components/MovieCard.tsx
```

Responsável pela exibição individual dos filmes contendo:

- Imagem
- Título
- Ano
- Gênero
- Botão Saiba Mais
- Botão de favorito

Após isso, a Home foi atualizada para utilizar os cards.

---

### 8. Página de Detalhes

Foi criada a rota dinâmica:

```
src/app/filme/[id]/page.tsx
```

Implementando:

- Captura do ID da URL
- Busca do filme no JSON
- Exibição das informações completas
- Exibição da sinopse
- Botão Voltar

---

### 9. Barra de Busca

A página inicial foi atualizada com um campo de busca utilizando `useState`.

A filtragem acontece em tempo real pelo título do filme.

---

### 10. Sistema de Favoritos

O componente `MovieCard` foi atualizado com um botão de coração.

Ao clicar:

🤍 Filme não favoritado  
❤️ Filme favoritado

O estado é mantido apenas em memória, conforme solicitado no desafio.

---

## Como executar

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

Acesse:

```
http://localhost:3000
```

## Estrutura

```
src
├── app
│   ├── filme
│   │   └── [id]
│   │       └── page.tsx
│   ├── page.tsx
│
├── components
│   └── MovieCard.tsx
│
├── data
│   └── movies.json
│
└── types
    └── movies.ts
```

## Resultado

Projeto desenvolvido seguindo todos os requisitos do desafio técnico da MyByte.