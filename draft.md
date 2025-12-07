# Components

Em React com TypeScript (TSX), os components são funções ou classes que retornam JSX, mas com tipagem estática para props, state e eventos. Isso garante segurança de tipos, melhor manutenção e uma experiência de desenvolvimento mais rica

## Tipos de Components em TSX

### Function Components (mais usados)

```tsx
type Props = {
  name: string;
  age?: number; // opcional
};

function Welcome({ name, age }: Props) {
  return <h1>Olá, {name}! {age && `Idade: ${age}`}</h1>;
}

export default Welcome;
```

Props tipadas garantem que name seja string e age opcional.

Hooks (useState, useEffect) também podem ser tipados.

### Class Components (menos comuns hoje)

```tsx
import React from 'react';

interface Props {
  name: string;
}

class Welcome extends React.Component<Props> {
  render() {
    return <h1>Olá, {this.props.name}</h1>;
  }
}
```

Usam interface para tipar props.

Ainda suportados, mas pouco usados em projetos modernos.

## Conceitos essenciais em TSX

### Props tipadas:

```tsx
type ButtonProps = { label: string; onClick: () => void };
```

### State tipado:

```tsx
const [count, setCount] = useState<number>(0);
```

### Eventos tipados:

```tsx
function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
  console.log(e.currentTarget);
}
```

### Children tipados:

```tsx
type CardProps = { children: React.ReactNode };
```

### Generics: permitem criar componentes flexíveis.

```tsx
function List<T>({ items }: { items: T[] }) {
  return <ul>{items.map((i, idx) => <li key={idx}>{String(i)}</li>)}</ul>;
}
```

# JSX & TSX

## JSX

JSX (JavaScript XML) é uma extensão de sintaxe para JavaScript.

Permite escrever HTML dentro do JavaScript de forma declarativa.

Exemplo:

```jsx
const element = <h1>Hello, world!</h1>;
```

O React transforma esse JSX em chamadas a React.createElement, que geram a árvore de elementos (Virtual DOM).

Não é HTML puro: parece HTML, mas pode conter lógica JavaScript dentro de {}.

```jsx
const name = "Felipe";
const element = <h1>Olá, {name}!</h1>;
```

## TSX

TSX (TypeScript XML) é a versão do JSX usada em arquivos TypeScript (.tsx).

Permite escrever JSX com tipagem estática.

Exemplo:

```tsx
type Props = { name: string; age?: number };

const Welcome = ({ name, age }: Props) => (
  <h1>Olá, {name}! {age && `Idade: ${age}`}</h1>
);
```

Aqui o TypeScript garante que name seja sempre uma string e age opcional.

TSX é hoje o padrão em projetos modernos porque combina a expressividade do JSX com a segurança do TypeScript.

## Regras fundamentais do JSX/TSX

## Um único elemento raiz
Todo componente deve retornar apenas um elemento pai.

Se houver vários irmãos, envolva-os em uma tag (<div>, <section>) ou em um Fragment (<> ... </>).

``` tsx
return (
  <>
    <h1>Olá</h1>
    <p>Mundo</p>
  </>
);
```

## Fechar todas as tags
Diferente do HTML, todas as tags devem ser fechadas corretamente.

```tsx
<img src="logo.png" />   // correto
<input type="text" />    // correto
```

## Atributos em camelCase
Propriedades e eventos usam camelCase em vez de minúsculas.

```tsx
<button onClick={handleClick}>Clique</button>
<div className="container"></div>
```

## Interpolação com {}
Para inserir valores ou expressões JavaScript/TypeScript dentro do JSX, use {}.

```tsx
const name = "Felipe";
<h1>Olá, {name}</h1>
```

## Class → className
Em JSX/TSX, o atributo class do HTML vira className.

```tsx
<div className="box"></div>
```

## Booleanos e valores
Atributos booleanos podem ser escritos sem valor.

```tsx
<input type="checkbox" checked />
```

Valores numéricos ou variáveis devem estar entre {}.

```tsx
<h1 style={{ fontSize: 20 }}>Texto</h1>
```

## Componentes começam com maiúscula
Tags com letra minúscula são interpretadas como HTML nativo.

Tags com letra maiúscula são interpretadas como componentes React.

```tsx
<div />        // HTML
<Header />     // Componente
```

## Tipagem em TSX
Em TSX, props, state e eventos devem ser tipados.

```tsx
type Props = { name: string };
const Welcome = ({ name }: Props) => <h1>Olá, {name}</h1>;
```

## Children
Conteúdo entre tags é passado como children.

```tsx
const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="card">{children}</div>
);
```

## Comentários
Comentários dentro do JSX precisam estar entre {}.

```tsx
<div>
  {/* Este é um comentário */}
  <p>Texto</p>
</div>
```

# Lists

Em React, lists são usadas para renderizar coleções de dados (arrays ou objetos) como elementos da interface. Você normalmente usa o método .map() para transformar cada item em JSX e precisa adicionar uma prop key única para ajudar o React a identificar cada elemento.

## Como renderizar uma lista

### Map

```tsx
function App() {
  const items = ['Apple', 'Banana', 'Cherry'];

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
```
Cada item do array é transformado em um <li>.

## Objetos

```tsx
type User = { id: number; name: string };

const users: User[] = [
  { id: 1, name: "José" },
  { id: 2, name: "Maria" },
];

function UserList() {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```
Aqui usamos user.id como key (melhor que usar o índice).

## Regras importantes

Sempre usar key única: ajuda o React a identificar elementos e otimizar re-renderizações.

Não usar índice como key (exceto em listas estáticas): pode causar problemas em atualizações.

Listas podem conter componentes: não apenas <li>, mas qualquer componente.

```tsx
{users.map(user => <UserCard key={user.id} user={user} />)}
```

Filtragem e transformação: você pode usar .filter(), .map(), .reduce() para manipular os dados antes de renderizar.

# Props

Props (abreviação de properties) são valores passados de um componente pai para um componente filho.

Funcionam como parâmetros de função, mas para componentes React.

São imutáveis: o componente filho não deve alterar os props que recebe.

```tsx
function Welcome(props: { name: string }) {
  return <h1>Olá, {props.name}!</h1>;
}

<Welcome name="Lara" />
```
Aqui name="Lara" é um prop passado para o componente Welcome.

## Tipando com type

```tsx
type Props = {
  name: string;
  age?: number; // opcional
};

const UserCard = ({ name, age }: Props) => (
  <div>
    <h2>{name}</h2>
    {age && <p>Idade: {age}</p>}
  </div>
);
```

## Tipando com interface

```tsx
interface ButtonProps {
  label: string;
  onClick: () => void;
}

const Button = ({ label, onClick }: ButtonProps) => (
  <button onClick={onClick}>{label}</button>
);
```

## Regras importantes sobre Props

Imutabilidade: props não podem ser alterados dentro do componente.

Tipagem: em TSX, sempre defina type ou interface para garantir segurança.

Default props: você pode definir valores padrão.
```tsx
const Avatar = ({ size = 50 }: { size?: number }) => (
  <img width={size} height={size} src="/avatar.png" />
);
```

Children: conteúdo passado entre tags é acessado via props.children.
```tsx
const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="card">{children}</div>
);

<Card><p>Texto dentro do card</p></Card>
```

Destructuring: é comum desestruturar props para clareza.
```tsx
const Welcome = ({ name }: { name: string }) => <h1>Olá, {name}</h1>;
```

# Conditional Rendering

Conditional Rendering significa renderizar componentes ou elementos baseados em condições lógicas.

É como usar if ou switch no JavaScript, mas aplicado ao JSX.

Permite criar interfaces dinâmicas: mostrar mensagens, botões, layouts diferentes dependendo do estado ou props.

## If tradicional

```tsx
function App() {
  const isLoggedIn = true;

  if (isLoggedIn) {
    return <h1>Bem-vindo!</h1>;
  }
  return <h1>Por favor, faça login</h1>;
}
```
O componente retorna um JSX diferente dependendo da condição.

## Operador ternário

```tsx
function App() {
  const isLoggedIn = false;

  return (
    <div>
      {isLoggedIn ? <h1>Bem-vindo!</h1> : <h1>Por favor, faça login</h1>}
    </div>
  );
}
```
Muito usado dentro do JSX para alternar entre duas opções.

## Operador lógico AND (&&)

```tsx
function App() {
  const hasMessages = true;

  return (
    <div>
      {hasMessages && <p>Você tem novas mensagens!</p>}
    </div>
  );
}
```
Renderiza o elemento apenas se a condição for verdadeira.

## Switch ou funções auxiliares

```tsx
function Status({ code }: { code: number }) {
  switch (code) {
    case 200: return <p>Sucesso</p>;
    case 404: return <p>Não encontrado</p>;
    default: return <p>Erro</p>;
  }
}
```
Útil quando há várias condições diferentes.

## Renderização condicional com componentes

Você pode criar componentes que recebem props e decidem o que mostrar:

```tsx
type AlertProps = { type: "success" | "error"; message: string };

const Alert = ({ type, message }: AlertProps) => {
  return (
    <div style={{ color: type === "success" ? "green" : "red" }}>
      {message}
    </div>
  );
};
```
## Regras importantes
Sempre retornar um único elemento raiz (pode ser div ou Fragment).

Evite lógica complexa dentro do JSX → extraia para funções auxiliares.

Use tipagem em TSX para garantir que props condicionais sejam válidas.

Não renderizar nada → basta retornar null.
```tsx
function Hidden({ show }: { show: boolean }) {
  if (!show) return null;
  return <p>Visível!</p>;
```

# Events

São equivalentes aos eventos do DOM, mas encapsulados em um objeto chamado SyntheticEvent.

Garantem consistência entre navegadores.

Permitem que você associe funções a elementos JSX para responder a interações.

```tsx
function MyButton() {
  function handleClick() {
    alert("Botão clicado!");
  }

  return <button onClick={handleClick}>Clique aqui</button>;
}
```
O evento onClick dispara a função handleClick.

## Principais eventos em React
Mouse events: onClick, onDoubleClick, onMouseEnter, onMouseLeave.

Keyboard events: onKeyDown, onKeyUp, onKeyPress.

Form events: onChange, onSubmit, onFocus, onBlur.

Touch events: onTouchStart, onTouchEnd.

Clipboard events: onCopy, onPaste.

## Diferenças entre eventos React e DOM
CamelCase: em React é onClick, no HTML seria onclick.

SyntheticEvent: React cria um wrapper para normalizar eventos.

Cross-browser: você não precisa se preocupar com diferenças entre navegadores.

Funções como handlers: você passa uma função, não uma string.

```tsx
<button onClick={() => console.log("Clicado!")}>Clique</button>
```

# State hooks

State é um objeto que guarda informações internas de um componente.

Hooks são funções especiais do React que permitem usar recursos como state e ciclo de vida em Function Components.

O mais usado é o useState, que cria e gerencia valores mutáveis dentro de um componente.

## useState
Sintaxe básica
```tsx
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Valor: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
    </div>
  );
}
```
count → valor atual do estado.

setCount → função que atualiza o estado.

useState(0) → valor inicial do estado.

## Regras dos State Hooks

### Chamados no topo do componente

Nunca dentro de loops, condições ou funções internas.

Isso garante que o React mantenha a ordem dos hooks.

### Imutabilidade

Você nunca altera o estado diretamente.

Nunca mutar diretamente estados em React (push, splice, sort, etc. são perigosos).

Sempre criar uma nova referência (usando spread, filter, map, ou métodos que retornam novos arrays).

Sempre usa a função de atualização (setState).

### Re-renderização

Quando o estado muda, o componente é re-renderizado automaticamente.

### Tipagem em TSX

Você pode tipar o estado para maior segurança:

```tsx
const [name, setName] = useState<string>("John");
const [age, setAge] = useState<number | null>(null);
```
## Atualização de estado

### Atualização simples
```tsx
setCount(count + 1);
```
### Atualização baseada no valor anterior
```tsx
setCount(prev => prev + 1);
```
Recomendado quando a atualização depende do estado anterior.

## Exemplos práticos
Input controlado
```tsx
function Form() {
  const [text, setText] = useState("");

  return (
    <input
      type="text"
      value={text}
      onChange={e => setText(e.target.value)}
    />
  );
}
```

Toggle
```tsx
function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button onClick={() => setIsOn(!isOn)}>
      {isOn ? "Ligado" : "Desligado"}
    </button>
  );
}
```

# Portal

Normalmente, quando você retorna JSX, ele é montado como filho direto do componente.

Com Portals, você pode renderizar esse JSX em outro nó do DOM (fora da árvore do componente pai).

Isso é feito com a função createPortal do pacote react-dom.

## Sintaxe

```tsx
import { createPortal } from "react-dom";

function MyComponent() {
  return createPortal(
    <div>Este conteúdo é renderizado fora da hierarquia normal</div>,
    document.getElementById("portal-root")! // nó alvo no DOM
  );
}
```
Primeiro argumento: o elemento React que você quer renderizar.

Segundo argumento: o nó DOM onde esse elemento será inserido.

Opcional: uma key para ajudar na reconciliação.

## Características importantes

Contexto preservado: mesmo que o elemento seja renderizado fora da hierarquia DOM, ele ainda faz parte da árvore React. Isso significa que continua tendo acesso a props, state e context.

Uso comum: modais, tooltips, dropdowns, menus suspensos — qualquer componente que precise “escapar” do fluxo normal de layout.

Não quebra eventos: eventos como onClick ou onChange funcionam normalmente, pois o React trata o Portal como filho lógico do componente.

## Exemplos

Modal
```tsx
function Modal({ children }) {
  return createPortal(
    <div className="modal">{children}</div>,
    document.body
  );
}
```
O modal aparece no document.body, mas ainda pertence ao componente que o chamou.

Tooltip
```tsx
function Tooltip({ text }) {
  return createPortal(
    <span className="tooltip">{text}</span>,
    document.getElementById("tooltip-root")!
  );
}
```
## Cuidados
Estrutura do DOM: é preciso garantir que o nó alvo (portal-root, tooltip-root, etc.) exista no HTML.

Acessibilidade: ao usar Portals para modais, lembre-se de gerenciar foco e navegação por teclado.

Estilização: como o elemento sai da hierarquia, pode ser necessário ajustar CSS (z-index, posicionamento).

# useEffect

Em React, o fluxo normal é renderizar UI a partir de estado e props.

Mas às vezes precisamos interagir com o “mundo externo”:

Buscar dados de uma API.

Registrar eventos do teclado ou mouse.

Manipular localStorage.

Manipular DOM diretamente.

Configurar timers (setTimeout, setInterval).

Essas ações são chamadas de efeitos colaterais, e o useEffect foi criado para lidar com elas.

## Sintaxe básica

```tsx
useEffect(() => {
  // código do efeito
  return () => {
    // cleanup opcional
  };
}, [dependencias]);
```

Primeiro argumento: função que contém o efeito.

Segundo argumento: array de dependências que controla quando o efeito deve rodar.

Return opcional: função de limpeza, executada antes do próximo efeito ou quando o componente desmonta.

## Comportamentos principais
Sem dependências: roda após cada renderização.
```tsx
useEffect(() => {
  console.log("Roda sempre");
});
```
Array vazio []: roda apenas uma vez, após o mount.
```tsx
useEffect(() => {
  console.log("Roda só na montagem");
}, []);
```
Com dependências: roda apenas quando alguma dependência muda.
```tsx
useEffect(() => {
  console.log("Roda quando count muda");
}, [count]);
```

## Exemplos

Buscar dados em API
```tsx
useEffect(() => {
  fetch("/api/data")
    .then(res => res.json())
    .then(setData);
}, []);
```

Adicionar/remover evento
```tsx
useEffect(() => {
  const handleResize = () => console.log(window.innerWidth);
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);
```

Timer
```tsx
useEffect(() => {
  const id = setInterval(() => setCount(c => c + 1), 1000);
  return () => clearInterval(id);
}, []);
```
## Cuidados e boas práticas
Evite loops infinitos: se você esquecer o array de dependências, o efeito roda em toda renderização.

Sempre limpe recursos: use o return para remover listeners ou cancelar timers.

Dependências corretas: inclua todas as variáveis usadas dentro do efeito no array de dependências.

Divida efeitos: se um efeito faz coisas diferentes, separe em múltiplos useEffect para clareza.

# Context API

Introduzida no React 16.3 (2018).

Permite criar um contexto que pode ser lido por qualquer componente dentro da árvore.

Funciona como um “canal” de comunicação: o Provider fornece dados e o Consumer (ou useContext) consome.

Não substitui totalmente bibliotecas como Redux, mas é ideal para casos simples e médios.

## Estrutura básica

### Criar o contexto

```tsx
import { createContext } from "react";

export const ThemeContext = createContext("light");
```

### Provider (fornece o valor)

```tsx
function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}
```

### Consumer (consome o valor)

Com hook:

``` tsx
import { useContext } from "react";

function Button() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Clique</button>;
}
```
Ou com <ThemeContext.Consumer> (menos usado hoje).

## Principais usos
Tema da aplicação (dark/light mode).

Idioma/localização.

Dados do usuário logado.

Configurações globais (ex.: preferências).

Gerenciamento de estado simples sem precisar de Redux ou Zustand.

## Cuidados e limitações
Re-renderizações: qualquer mudança no valor do Provider faz todos os consumidores re-renderizarem.

Não é ideal para estados muito grandes ou complexos (aí Redux/Zustand podem ser melhores).

Evite sobreuso: usar Context para tudo pode deixar o código confuso.

Divida contextos: em vez de um contexto gigante, crie vários menores (ex.: ThemeContext, UserContext).

## Boas práticas
Criar contextos específicos para cada tipo de dado.

Usar useContext em vez de <Consumer>.

Encapsular lógica em hooks personalizados:
```tsx
const useTheme = () => useContext(ThemeContext);
```

Combinar com useReducer para estados mais complexos.

Evitar passar objetos/funções inline sem useMemo ou useCallback, para reduzir re-renderizações.

# useReducer

É uma alternativa ao useState para gerenciar estados mais complexos.

Funciona parecido com o padrão Reducer do Redux: você define um estado inicial e uma função reducer que decide como atualizar o estado com base em uma ação.

Ideal quando há múltiplos campos ou lógica de atualização mais elaborada.

## Sintaxe

```tsx
const [state, dispatch] = useReducer(reducer, initialState);
```
state → valor atual do estado.

dispatch → função usada para enviar ações.

reducer → função que recebe (state, action) e retorna o novo estado.

initialState → estado inicial.

## Exemplo

```tsx
import React, { useReducer } from "react";

type State = { count: number };
type Action = { type: "increment" | "decrement" | "reset" };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <p>Valor: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}
```
Aqui o dispatch envia ações para o reducer, que decide como atualizar o estado.

## Quando usar
Estados com múltiplos campos (ex.: formulários complexos).

Quando a lógica de atualização é condicional ou extensa.

Quando você quer organizar melhor as transições de estado.

# useRef
É um hook que retorna um objeto mutável com a propriedade .current.

Esse objeto persiste durante todo o ciclo de vida do componente, mas não dispara re-render quando é alterado.

## Sintaxe
```tsx
const ref = useRef(initialValue);
// ref.current = initialValue
```

## Principais usos do useRef

### Referenciar elementos do DOM
Usado para acessar diretamente elementos renderizados.

Exemplo:

```tsx
import { useRef, useEffect } from "react";

function InputFocus() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus(); // foca automaticamente no input
  }, []);

  return <input ref={inputRef} type="text" />;
}
```
Aqui, inputRef.current aponta para o elemento <input>.

### Guardar valores entre renders sem re-renderizar
Diferente do useState, mudar ref.current não causa re-render.

Exemplo:

```tsx
const renderCount = useRef(0);
renderCount.current += 1;
console.log("Renderizou:", renderCount.current);
```
Útil para armazenar contadores, valores temporários ou dados que não precisam atualizar a UI.

### Armazenar valores mutáveis
Pode guardar qualquer coisa: números, objetos, funções, até instâncias de APIs.

Exemplo:

```tsx
const timerRef = useRef<number | null>(null);

const startTimer = () => {
  timerRef.current = window.setInterval(() => {
    console.log("tick");
  }, 1000);
};

const stopTimer = () => {
  if (timerRef.current) clearInterval(timerRef.current);
};
```
👉 Aqui, timerRef guarda o ID do intervalo sem precisar de useState.

### Evitar recriação de funções/objetos
Pode ser usado para manter uma referência estável sem recriar em cada render.

Exemplo:

```tsx
const stableFn = useRef(() => console.log("Função estável"));
```
Útil em callbacks ou integração com bibliotecas externas.

## Diferença entre useRef e useState
Aspecto	    |  useState	                            | useRef
Atualização	|  Dispara re-render	                  | Não dispara re-render
Persistência|	Persiste entre renders	              | Persiste entre renders
Uso típico	|  Estado da UI	                        | Referência a DOM / valores mutáveis
Performance	|  Pode causar re-render desnecessário	| Evita re-render

## Cuidados
Não use useRef para substituir useState quando precisar atualizar a UI.

Alterar ref.current não atualiza o componente visualmente.

Sempre inicialize com null quando for referenciar elementos DOM.

Em TypeScript, tipar corretamente ajuda:

```tsx
const divRef = useRef<HTMLDivElement | null>(null);
```

# Custom Hooks
São funções JavaScript criadas por você que usam Hooks do React (useState, useEffect, useRef, etc.) para encapsular lógica reutilizável.

Eles seguem a convenção de nome: devem começar com use (ex.: useFetch, useLocalStorage).

Permitem abstrair lógica de estado e efeitos para que vários componentes possam compartilhar sem duplicação de código.

## Por que usar Custom Hooks
Reutilização de lógica: evita repetir useEffect, useState e outras combinações em vários componentes.

Organização: separa responsabilidades, deixando os componentes mais limpos.

Testabilidade: facilita testar a lógica isoladamente.

Composição: você pode combinar vários hooks dentro de um custom hook.

## Regras dos Custom Hooks
Devem começar com use → isso permite que o React valide corretamente.

Seguem as mesmas regras dos Hooks:

Só podem ser chamados em nível superior (não dentro de loops, condições ou funções internas).

Só podem ser usados dentro de componentes React ou outros hooks.

Podem usar qualquer hook interno (useState, useEffect, useReducer, useRef, etc.).

Exemplo clássico: useLocalStorage
```tsx
import { useState, useEffect } from "react";

function useLocalStorage(key: string, initialValue: string) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored !== null ? stored : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, value);
  }, [key, value]);

  return [value, setValue] as const;
}

// Uso em um componente
function App() {
  const [name, setName] = useLocalStorage("name", "John");

  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>Nome salvo: {name}</p>
    </div>
  );
}
```
Aqui, useLocalStorage encapsula a lógica de salvar/ler valores no localStorage. Qualquer componente pode usar esse hook sem precisar repetir a lógica.

# useId
É um hook do React que gera um ID único e estável para cada componente.

Esse ID é consistente entre renders (não muda a cada re-render).

É útil principalmente para acessibilidade e para associar elementos no DOM (ex.: <label> com <input>).

## Por que ele existe
Antes do useId, muitos devs usavam:

Math.random() → não é estável entre renders.

Bibliotecas externas (como uuid).

IDs hardcoded → não funcionam bem em listas ou componentes reutilizados.

O problema maior era com Server-Side Rendering (SSR): IDs gerados no servidor precisavam bater com os IDs gerados no cliente. O useId resolve isso garantindo consistência entre server e client.

## Como usar
Exemplo clássico com acessibilidade:

```tsx
import { useId } from "react";

function InputWithLabel() {
  const id = useId();

  return (
    <div>
      <label htmlFor={id}>Nome:</label>
      <input id={id} type="text" />
    </div>
  );
}
```
Aqui, o label e o input compartilham o mesmo ID gerado pelo useId, garantindo que o campo seja corretamente associado para leitores de tela.

## Características importantes
Estável entre renders: o ID não muda quando o componente re-renderiza.

Único por componente: cada chamada a useId gera um novo ID.

Seguro para SSR: IDs são consistentes entre servidor e cliente.

Prefixo automático: React gera IDs com prefixos (:r0:, :r1: etc.), garantindo unicidade.

## Exemplos de uso prático
1. Formulários acessíveis
```tsx
function Checkbox() {
  const id = useId();
  return (
    <div>
      <input type="checkbox" id={id} />
      <label htmlFor={id}>Aceito os termos</label>
    </div>
  );
}
```

2. Componentes reutilizáveis
```tsx
function CustomInput({ label }: { label: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </div>
  );
}
```
Cada instância do componente terá IDs diferentes, evitando conflitos.

3. Combinação com atributos ARIA
```tsx
function Tooltip() {
  const id = useId();
  return (
    <div>
      <button aria-describedby={id}>Info</button>
      <span id={id}>Este é um tooltip</span>
    </div>
  );
}
```

## Cuidados
Não use useId para chaves de listas (key em .map).

Ele não substitui uuid ou Math.random quando você precisa de IDs persistentes fora do ciclo de vida do componente.

É voltado para atributos de acessibilidade e ligação de elementos no DOM.

# React Hook Form

Biblioteca para criação e gerenciamento de formulários em React.

Foco em performance: evita re-renderizações desnecessárias.

Usa hooks (useForm, useController, etc.) para integrar inputs ao estado do formulário.

Compatível com inputs controlados e não controlados.

Muito usado em projetos profissionais porque reduz código repetitivo e melhora a experiência do desenvolvedor.

## Principais recursos
useForm: hook central que fornece métodos como register, handleSubmit, reset, watch.

register: conecta inputs nativos ao formulário sem precisar de useState para cada campo.

Controller: É usado para inputs controlados (componentes de UI complexos, como TextField do MUI, Select do Ant Design, DatePicker, etc.).

handleSubmit: função que processa os dados quando o formulário é enviado.

Validação integrada: suporta validação nativa do HTML5 e integração com bibliotecas como Yup e Zod.

formState: contém várias informações sobre o estado atual do formulário como errors, isDirty, dirtyFields, isValid, isSubmitting, isSubmitted, submitCount, touchedFields, isValidating.

Performance: inputs não disparam re-renderizações em cascata, apenas atualizam quando necessário.

Reset e persistência: fácil de limpar ou restaurar valores.

## Exemplo
Componentes Nativos:
```tsx
import { useForm } from "react-hook-form";

type FormData = {
  name: string;
  email: string;
};

export default function App() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("name", { required: "Nome é obrigatório" })} />
      {errors.name && <p>{errors.name.message}</p>}

      <input {...register("email", { required: "Email é obrigatório" })} />
      {errors.email && <p>{errors.email.message}</p>}

      <button type="submit">Enviar</button>
    </form>
  );
}
```

Componentes de UI
```tsx
import { useForm, Controller } from "react-hook-form";
import { TextField } from "@mui/material";

export default function App() {
  const { control, handleSubmit } = useForm();

  return (
    <form onSubmit={handleSubmit((data) => console.log(data))}>
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField {...field} label="Email" variant="outlined" />
        )}
      />
      <button type="submit">Enviar</button>
    </form>
  );
}
```

## Vantagens
Menos código comparado a formulários controlados com useState.

Alta performance em formulários grandes.

Integração fácil com bibliotecas de validação (Yup, Zod).

Suporte a TypeScript, garantindo tipagem forte.

Acessibilidade: funciona bem com inputs nativos e bibliotecas de UI (MUI, Chakra, etc.).

## Pontos de atenção
Requer aprender a sintaxe dos hooks (register, handleSubmit).

Em casos muito customizados, pode ser necessário usar Controller para inputs controlados (ex.: componentes de UI complexos).

Se o projeto for muito simples, pode ser “overkill” usar uma biblioteca só para 1–2 inputs.

# React 19

## Principais novidades do React 19

1. Actions API
Nova forma de lidar com ações assíncronas (como envio de formulários ou mutações de dados).

Simplifica chamadas de API: você dispara a ação e o React gerencia estados como pending, success e error.

Evita muito código repetitivo de loading e tratamento de erros.

2. React Compiler
Ferramenta que otimiza automaticamente o código React sem mudar a sintaxe.

Analisa componentes e gera versões mais performáticas.

Reduz re-renderizações desnecessárias, melhorando a experiência do usuário.

Menos necessidade de escrever useMemo e useCallback manualmente.

3. Suspense aprimorado
Suporte a pre-warming de árvores suspensas (carregamento antecipado).

Melhor integração com streaming de dados e Server Components.

Experiência mais fluida em carregamentos assíncronos.

4. Server Components
Evolução da renderização híbrida: parte no servidor, parte no cliente.

Permite enviar menos JavaScript para o navegador, melhorando performance.

Integração com frameworks como Next.js e Remix.

5. Novos Hooks e APIs
Hooks para lidar com Actions e estados assíncronos.

Novas APIs estáticas do React DOM para manipulação mais eficiente.

Melhor suporte a streaming e renderização progressiva.

6. Melhorias de Debugging
Introdução do Owner Stack, que ajuda a rastrear erros mostrando a cadeia de componentes.

Facilita encontrar a origem de problemas em árvores complexas.

## Impacto para desenvolvedores
Migração simples: quem já usa React 18 consegue migrar sem grandes quebras, mas precisa revisar pontos como Suspense e Actions.

Performance superior: menos re-renderizações e carregamentos mais rápidos.

Código mais limpo: menos necessidade de estados manuais para loading/error.

Integração com frameworks: Next.js já está adaptado para tirar proveito do React 19.

# Supense
É um boundary que envolve parte da árvore de componentes.

Se algum filho “suspender” (por exemplo, ao esperar uma Promise ou recurso assíncrono), o React mostra o fallback definido até que o conteúdo esteja pronto.

## Sintaxe básica:
```tsx
<Suspense fallback={<Loading />}>
  <MyComponent />
</Suspense>
```

## Casos de uso
Carregamento de dados
```tsx
<Suspense fallback={<p>Carregando...</p>}>
  <UserProfile />
</Suspense>
```
O UserProfile pode suspender até que os dados sejam carregados.

Code splitting com React.lazy
```tsx
const Settings = React.lazy(() => import("./Settings"));

<Suspense fallback={<Spinner />}>
  <Settings />
</Suspense>
```

Streaming progressivo
Em React 19, você pode revelar conteúdo em blocos, melhorando a percepção de velocidade.

UI responsiva em transições
Evita que a interface desapareça durante atualizações, mostrando o fallback apenas quando necessário.

# use
Permite que você consuma uma Promise ou um Context diretamente dentro de um componente ou hook.

Quando usado com uma Promise:

Se a Promise ainda está pendente, o componente suspende automaticamente até que ela seja resolvida.

Se a Promise resolve, retorna o valor.

Se rejeita, dispara um erro que pode ser tratado por um Error Boundary.

Quando usado com Context:

É uma alternativa ao useContext, mas mais integrada ao novo modelo de renderização.

## Sintaxe Básia 
```tsx
import { use } from "react";

function MessageComponent({ messagePromise }) {
  const message = use(messagePromise);   // lê valor da Promise
  const theme = use(ThemeContext);       // lê valor do Context

  return <p style={{ color: theme.color }}>{message}</p>;
}
```

## Diferenças em relação aos hooks antigos
### Antes (React 18):

Para Promises, você precisava usar useEffect + useState para buscar dados.

Para Context, você usava useContext.

### Agora (React 19):

use() elimina o boilerplate de useEffect/useState para Promises.

Suspense cuida do estado de carregamento automaticamente.

use() pode ser chamado dentro de loops e condicionais, diferente dos hooks tradicionais.

## Casos de uso principais
Data fetching assíncrono: ler diretamente o resultado de uma Promise sem precisar de estados extras.

Server Components: integração natural com dados que vêm do servidor.

Context: alternativa mais simples ao useContext.

Streaming de dados: funciona bem com Suspense para renderização progressiva.

# Action

São funções assíncronas que você conecta diretamente a elementos como <form> ou <button>.

O React coordena automaticamente o estado da ação (pendente, concluída, erro).

Elas funcionam em conjunto com os novos hooks:

useActionState → gerencia o estado retornado pela ação.

useFormStatus → fornece informações sobre o status atual do formulário (ex.: pending). só funciona dentro de um componente filho do <form>

## Sintaxe básica
```tsx
import { useActionState } from "react";

function Form() {
  const [error, submitAction, isPending] = useActionState(
    async (prevError, formData) => {
      const result = await api.save(formData.get("email"));
      if (!result.ok) return "Erro ao salvar";
      return "";
    },
    "" // estado inicial
  );

  return (
    <form action={submitAction}>
      <input type="email" name="email" />
      <button type="submit" disabled={isPending}>
        {isPending ? "Enviando..." : "Enviar"}
      </button>
      {error && <p>{error}</p>}
    </form>
  );
}
```
Loading (isPending).

Erro (estado retornado).

Sucesso (quando não há erro).

# Framer Motion
É uma biblioteca de animação para React, JavaScript e Vue que oferece uma API simples, poderosa e altamente performática para criar transições, gestos e efeitos visuais modernos em interfaces. Ela é usada tanto em projetos pequenos quanto em aplicações complexas porque combina facilidade de uso com recursos avançados

## Principais recursos
**API declarativa**: Você descreve o estado inicial e final, e a biblioteca cuida da transição.

**Gestos e interações**: Suporte nativo para drag, hover, tap e outros gestos comuns.

**Transições de layout**: Anima automaticamente mudanças de posição e tamanho de elementos.

**Animações de entrada e saída**: Componente AnimatePresence facilita animar elementos que entram ou saem da árvore do React.

**Scroll animations**: Efeitos vinculados ao scroll, com aceleração via GPU.

**Springs e keyframes**: Suporte a animações físicas (molas) e sequências de keyframes.

**Performance**: Usa APIs nativas do navegador e aceleração por hardware para atingir até 120fps.

**Compatibilidade com TypeScript**: Tipagem robusta e pronta para produção.

## Exemplos

1. Animação simples
```tsx
import { motion } from "framer-motion";

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
>
  Olá, mundo!
</motion.div>
```
O elemento começa invisível e aparece suavemente em 1 segundo.

2. Animação com gestos
```tsx
<motion.button
  whileHover={{ scale: 1.2 }}
  whileTap={{ scale: 0.9 }}
>
  Clique aqui
</motion.button>
```
O botão cresce ao passar o mouse e diminui ao clicar.

3. Saída animada
```tsx
import { AnimatePresence, motion } from "framer-motion";

<AnimatePresence>
  {isVisible && (
    <motion.div
      exit={{ opacity: 0, y: -20 }}
    >
      Conteúdo animado
    </motion.div>
  )}
</AnimatePresence>
```
O conteúdo desaparece suavemente quando isVisible muda para false.

# Motion

Origem: Evolução do Framer Motion, agora chamado apenas de Motion.

Plataformas suportadas: React, Vue e JavaScript puro.

Propósito: Simplificar a criação de animações declarativas sem precisar manipular diretamente CSS ou APIs de baixo nível.

Performance: Usa um motor híbrido que combina JavaScript com APIs nativas do navegador, garantindo animações aceleradas por GPU.

## Principais recursos
API declarativa: Você define estados iniciais e finais, e o Motion cuida da transição.

Gestos e interações: Suporte nativo para drag, hover, tap e outros gestos.

Transições de layout: Anima automaticamente mudanças de posição e tamanho de elementos.

Scroll animations: Efeitos vinculados ao scroll, com aceleração por hardware.

AnimatePresence: Facilita animar elementos que entram e saem da árvore do React.

Springs e keyframes: Suporte a animações físicas (molas) e sequências de keyframes.

TypeScript: Tipagem robusta e pronta para produção.

# Exemplos
1. Animação simples
```tsx
import { motion } from "motion";

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
>
  Olá, mundo!
</motion.div>
```

2. Animação com gestos
```tsx
<motion.button
  whileHover={{ scale: 1.2 }}
  whileTap={{ scale: 0.9 }}
>
  Clique aqui
</motion.button>
```

3. Saída animada
```tsx
import { AnimatePresence, motion } from "motion";

<AnimatePresence>
  {isVisible && (
    <motion.div exit={{ opacity: 0, y: -20 }}>
      Conteúdo animado
    </motion.div>
  )}
</AnimatePresence>
```

# useMotionValue

É um hook do Framer Motion que cria e gerencia um valor animável reativo.

Diferente de um useState, ele não dispara re-renderizações do React a cada mudança.

Ele é pensado para valores que mudam constantemente (como posição, escala, opacidade) e precisam ser animados de forma fluida.

## Características principais
Reatividade fora do React: o valor pode mudar centenas de vezes por segundo sem causar re-render.

Integração com Motion Components: você pode passar o motionValue diretamente para props (style={{ x }}).

Observável: você pode escutar mudanças com .onChange(callback).

Animável: pode ser usado com animate, spring, tween, etc.

Sincronização com gestos: funciona muito bem com drag, scroll, whileHover, etc.

## Exemplo

```tsx
import { motion, useMotionValue } from "framer-motion"

export default function MotionValueExample() {
  const x = useMotionValue(0) // valor inicial

  return (
    <motion.div
      drag="x"
      style={{
        x, // vincula o motionValue diretamente ao estilo
        width: 100,
        height: 100,
        backgroundColor: "orange",
      }}
    />
  )
}
```
x é um motionValue que começa em 0.

Ao arrastar, o Framer Motion atualiza x em tempo real.

O React não precisa re-renderizar, porque o valor é aplicado direto no estilo.

```tsx
import { useMotionValue } from "framer-motion"
import { useEffect } from "react"

const x = useMotionValue(0)

useEffect(() => {
  const unsubscribe = x.onChange(latest => {
    console.log("Novo valor de x:", latest)
  })
  return unsubscribe
}, [x])
```
Isso é útil para sincronizar animações com outros efeitos (ex.: mudar cor conforme posição).

```tsx
import { motion, useMotionValue, useTransform } from "framer-motion"

export default function TransformExample() {
  const x = useMotionValue(0)
  const opacity = useTransform(x, [-200, 0, 200], [0, 1, 0])

  return (
    <motion.div
      drag="x"
      style={{ x, opacity }}
      className="w-32 h-32 bg-blue-500"
    />
  )
}
```
Arrastar para a esquerda → opacidade vai para 0.

No centro → opacidade = 1.

Arrastar para a direita → opacidade volta para 0.

# useSpring

É um hook React do Framer Motion.

Cria um motion value animável que se move até o valor alvo com física de mola.

Pode receber um número inicial, uma string com unidade (px, %, vh), ou até outro motion value.

Sempre que o valor muda, ele não “teleporta”: ele anima suavemente até o novo valor.

## Exemplo
```tsx
import { motion, useSpring } from "framer-motion"

export default function SpringExample() {
  const x = useSpring(0) // valor inicial

  return (
    <motion.div
      drag="x"
      style={{ x, width: 100, height: 100, backgroundColor: "orange" }}
    />
  )
}
```
Aqui, ao arrastar, o quadrado segue o movimento com efeito de mola.

# useTransform

É um hook do Framer Motion que permite mapear um motion value para outro valor.

Funciona como uma espécie de “função de transformação reativa”: sempre que o valor original muda, o derivado muda automaticamente.

Serve para criar relações dinâmicas entre valores (ex.: posição → opacidade, scroll → escala, drag → cor)

## Sintaxe
```tsx
const transformed = useTransform(value, inputRange, outputRange)
```

value → o motion value original (ex.: x, scrollY).

inputRange → intervalo de valores de entrada.

outputRange → intervalo de valores de saída.

Sempre que value mudar, o transformed muda proporcionalmente.

## Exemplo
```tsx
import { motion, useMotionValue, useTransform } from "framer-motion"

export default function TransformExample() {
  const x = useMotionValue(0)
  const opacity = useTransform(x, [-200, 0, 200], [0, 1, 0])

  return (
    <motion.div
      drag="x"
      style={{ x, opacity }}
      className="w-32 h-32 bg-blue-500"
    />
  )
}
```
Quando arrasta para a esquerda (x = -200), opacidade = 0.

No centro (x = 0), opacidade = 1.

Para a direita (x = 200), opacidade volta a 0.

Resultado: o quadrado aparece e desaparece conforme o arraste.

## Usando funções customizadas
Além de ranges, você pode passar uma função para transformar o valor:

```tsx
const rotate = useTransform(x, v => v / 5)
```
Aqui, o valor de x é dividido por 5 e usado como rotação.

## Casos de uso comuns
Scroll animations: mapear scrollY para opacidade, escala ou cor.

Parallax: criar camadas que se movem em velocidades diferentes.

Gestos: transformar drag em efeitos visuais (ex.: arrastar → mudar cor).

Progress bars: mapear valores contínuos para largura ou preenchimento.

Sincronização: conectar múltiplos elementos a um mesmo motion value, mas com transformações diferentes.

## Diferença para useMotionValue
useMotionValue guarda o valor cru.

useTransform deriva outros valores reativos a partir dele.

Juntos, eles permitem criar cadeias de animações sem re-renderizar o React.

# Scroll triggered animations

Definição: São animações que acontecem em resposta ao scroll do usuário.

Tipos principais:

Scroll-triggered: a animação começa quando o elemento entra na viewport.

Scroll-linked: o valor da animação está diretamente ligado ao progresso do scroll (ex.: parallax, efeitos contínuos).

## Exemplos comuns
Fade-in: elementos aparecem suavemente quando entram na tela.

Slide-in: conteúdo desliza de baixo ou dos lados ao ser revelado.

Parallax: camadas se movem em velocidades diferentes conforme o scroll.

Pinning: um elemento “fica preso” na tela enquanto o resto continua rolando.

Staggered reveal: itens de uma lista aparecem em sequência conforme entram na viewport.

# Scroll-driven animation

Definição: São animações que usam o scroll como linha do tempo.

Diferente das animações tradicionais (baseadas em tempo), aqui o progresso da animação depende da posição de rolagem.

Exemplos:

Fundo que se move em velocidade diferente (parallax).

Barra de progresso que acompanha a leitura.

Elementos que mudam cor ou forma conforme entram na viewport.

# whileInView

Definição: É uma prop que define o estado de animação de um componente quando ele está visível na viewport.

Funciona junto com initial (estado inicial) e transition (configuração da transição).

É ideal para criar efeitos de revelação ao rolar a página.

## Sintaxe básica
```tsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
/>
```
Aqui, o elemento começa invisível e deslocado (opacity:0, y:50) e, ao entrar na viewport, anima para visível e na posição original.

## Opções adicionais com viewport
A prop viewport permite controlar como e quando a animação dispara:

once: true → anima apenas na primeira vez que o elemento entra na viewport.

amount → define quanto do elemento precisa estar visível para disparar (ex.: amount: 0.5 = metade visível).

Exemplo:

```tsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true, amount: 0.5 }}
/>
```

# Viewport Prop

É uma prop opcional que você passa junto com whileInView.

Define configurações de visibilidade: quando o elemento deve ser considerado “em view” (visível na viewport).

Permite controlar se a animação roda uma vez só ou toda vez que entra/sai da tela, além de ajustar o quanto do elemento precisa estar visível.

# Principais opções
A viewport aceita um objeto com propriedades:

once: true | false

true → anima apenas na primeira vez que o elemento entra na viewport.

false → anima sempre que entra/sai da viewport.

Padrão: false.

amount: number | "some" | "all"

Define a porcentagem do elemento que precisa estar visível para disparar a animação.

0.5 → 50% do elemento precisa estar visível.

"some" → qualquer parte visível já dispara.

"all" → só dispara quando o elemento inteiro está visível.

Padrão: "some".

## Exemplo prático
```tsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true, amount: 0.5 }}
/>
```
Aqui:

O elemento começa invisível e deslocado.

Quando 50% dele entra na viewport, anima para visível.

Como once: true, a animação só acontece uma vez (não repete ao sair/entrar de novo).

# useScroll

É um hook do Framer Motion que fornece motion values reativos baseados na rolagem da página ou de um contêiner específico.

Ele captura o progresso do scroll e expõe valores que podem ser usados em animações.

Ideal para criar scroll-driven animations (parallax, progress bars, revelações).

## O que retorna
Quando você chama useScroll(), ele retorna um objeto com dois motion values principais:

scrollX → posição horizontal do scroll.

scrollY → posição vertical do scroll.

scrollXProgress → progresso horizontal normalizado (de 0 a 1).

scrollYProgress → progresso vertical normalizado (de 0 a 1).

Esses valores são motion values, ou seja, podem ser passados direto em style ou transformados com useTransform.

## O que retorna
Quando você chama useScroll(), ele retorna um objeto com dois motion values principais:

scrollX → posição horizontal do scroll.

scrollY → posição vertical do scroll.

scrollXProgress → progresso horizontal normalizado (de 0 a 1).

scrollYProgress → progresso vertical normalizado (de 0 a 1).

Esses valores são motion values, ou seja, podem ser passados direto em style ou transformados com useTransform.

## Exemplos

Barra de progresso
```tsx
import { motion, useScroll } from "framer-motion"

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <motion.div
      style={{
        scaleX: scrollYProgress, // cresce conforme o scroll
        transformOrigin: "0%",
        height: 5,
        background: "blue",
      }}
    />
  )
}
```
Aqui, a barra cresce horizontalmente conforme o usuário rola a página.

Usando com contêiner específico
Você pode observar o scroll de um elemento em vez da página inteira:
```tsx
const ref = useRef(null)
const { scrollYProgress } = useScroll({ container: ref })

return (
  <div ref={ref} style={{ overflowY: "scroll", height: 300 }}>
    <motion.div style={{ opacity: scrollYProgress }}>
      Conteúdo que muda conforme o scroll do contêiner
    </motion.div>
  </div>
)
```

# Zustand
Origem: Criado pela equipe pmndrs (mesma comunidade de React Three Fiber).

Definição: Um gerenciador de estado “bearbones” (essencial, sem excesso de código).

Objetivo: Resolver problemas comuns de gerenciamento de estado em React, como:

“Zombie child problem” (componentes renderizando com estado desatualizado).

Concurrency do React (concorrência de renderizações).

Perda de contexto em renderizadores mistos.

## Principais características
API baseada em hooks: O store é criado como um hook (useStore).

Sem boilerplate: Não exige actions, reducers ou dispatch como no Redux.

Performance: Atualiza apenas os componentes que realmente usam o estado.

Flexibilidade: Suporta qualquer tipo de dado (primitivos, objetos, funções).

Escalabilidade: Funciona bem em projetos pequenos e grandes.

Persistência: Pode salvar estado em localStorage ou outros storages.

Middlewares: Extensível com middlewares para logging, devtools, persistência etc.

## Onde o estado do Zustand fica
O Zustand cria uma store JavaScript em memória, fora da árvore de componentes do React.

Essa store é basicamente um objeto mantido internamente pela função create().

Quando você chama useStore, o hook conecta o componente ao pedaço do estado que você pediu.

O estado não fica dentro de um Context.Provider nem dentro de um componente — ele vive numa instância global de store que o React acessa via hooks.

## Exemplo
```tsx
import create from 'zustand'

// Criando o store
const useStore = create(set => ({
  count: 0,
  increase: () => set(state => ({ count: state.count + 1 })),
  decrease: () => set(state => ({ count: state.count - 1 }))
}))

// Usando no componente
function Counter() {
  const { count, increase, decrease } = useStore()
  return (
    <div>
      <p>{count}</p>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
    </div>
  )
}
```
Aqui o useStore é o hook que expõe o estado e as funções de atualização.

## Pontos de atenção
Menos estrutura: Por ser minimalista, pode exigir disciplina em projetos grandes.

Comunidade menor que Redux: Embora esteja crescendo rápido, ainda não tem tantos recursos e tutoriais quanto Redux.

DevTools: Precisa de middleware para integrar com Redux DevTools.

# Redux
Biblioteca JavaScript para gerenciamento de estado global.

Criada por Dan Abramov e Andrew Clark em 2015.

Baseada nos princípios da arquitetura Flux e no conceito de estado imutável.

O objetivo é tornar o comportamento da aplicação previsível, fácil de testar e debugar.

## Princípios fundamentais

### Single Source of Truth
Todo o estado da aplicação é mantido em um único objeto chamado store.

### State é somente leitura
O estado nunca é alterado diretamente; apenas através de actions.

### Mudanças via funções puras
As mudanças de estado são feitas por reducers, que são funções puras que recebem o estado atual e uma action, retornando um novo estado.

## Componentes principais
Store: Contém o estado global e métodos como getState(), dispatch(), subscribe().

Actions: Objetos simples que descrevem o que aconteceu (ex.: { type: "INCREMENT" }).

Reducers: Funções puras que recebem o estado e a action e retornam o novo estado.

Dispatch: Método usado para enviar actions para a store.

Middleware: Extensões que interceptam actions (ex.: Redux Thunk para async).

## Exemplo
```tsx
// redux-puro.js
import { createStore } from "redux";

// 1. Definição de actions
const INCREMENT = "INCREMENT";
const DECREMENT = "DECREMENT";

// 2. Action creators
export const increment = () => ({ type: INCREMENT });
export const decrement = () => ({ type: DECREMENT });

// 3. Reducer
function counterReducer(state = { value: 0 }, action) {
  switch (action.type) {
    case INCREMENT:
      return { value: state.value + 1 };
    case DECREMENT:
      return { value: state.value - 1 };
    default:
      return state;
  }
}

// 4. Store
const store = createStore(counterReducer);

export default store;

```
Note como é necessário criar manualmente actions, reducers e configurar a store.

# Redux Toolkit
Oficial: Criado e mantido pela equipe do Redux.

Opinionado: Fornece uma forma padrão e recomendada de estruturar Redux.

“Batteries-included”: Já vem com utilitários prontos para os casos mais comuns.

Objetivo: Reduzir a verbosidade e o “boilerplate” do Redux tradicional.

## Principais recursos
configureStore: Cria a store já configurada com middlewares úteis (como Redux Thunk).

createSlice: Permite definir reducers e actions juntos em um “slice” de estado.

createAsyncThunk: Simplifica chamadas assíncronas (ex.: requisições HTTP).

Imutabilidade automática: Internamente usa Immer, permitindo escrever lógica como se fosse mutável, mas garantindo estado imutável.

Integração com React-Redux: Funciona perfeitamente com hooks (useSelector, useDispatch).

Inclui addons populares: Redux Thunk (para async) e Reselect (para selectors) já estão prontos.

## Exemplo
```tsx
// redux-toolkit.js
import { configureStore, createSlice } from "@reduxjs/toolkit";

// 1. Slice (actions + reducer juntos)
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 },
  },
});

// 2. Store
const store = configureStore({
  reducer: { counter: counterSlice.reducer },
});

// 3. Exporta actions automaticamente
export const { increment, decrement } = counterSlice.actions;
export default store;
```

## Casos de uso principais do Redux Toolkit
### Gerenciamento de estado global em apps grandes
Quando vários componentes precisam acessar e modificar o mesmo estado.

Exemplo: carrinho de compras em um e-commerce, onde diferentes partes da aplicação (header, página de checkout, resumo de pedido) precisam do mesmo estado.

### Lógica assíncrona complexa
RTK inclui createAsyncThunk, que simplifica chamadas a APIs e tratamento de estados de requisição (loading, success, error).

Exemplo: buscar dados de usuários, produtos ou posts de uma API e armazenar no estado global.

### Aplicações com múltiplos domínios de estado
RTK organiza o estado em “slices”, cada um responsável por uma parte da aplicação.

Exemplo: userSlice, productsSlice, cartSlice.