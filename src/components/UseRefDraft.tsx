import { useRef, useEffect } from "react";

const UseRefDraft = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);

/*   O useEffect roda depois que o componente foi renderizado 
  e o DOM está pronto.Assim, quando chamamos inputRef.current?.focus(), 
  temos certeza de que o <input> já existe. */
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

 const handleClick = () => {
    if (inputRef.current) {
      inputRef.current.value = "Valor injetado pelo botão!";
    }
  };

  return (
    <div>
      <h2>Exemplo clássico de useRef</h2>
      <input ref={inputRef} type="text" placeholder="Digite algo..." />
      <button onClick={handleClick}>Injetar valor</button>
    </div>
  );
};

export default UseRefDraft;
