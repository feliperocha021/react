import { useRef, type FormEvent } from "react"

const UncontrolledForm = () => {
  const nameInput = useRef<HTMLInputElement>(null);
  const ageInput = useRef<HTMLInputElement>(null);
  const emailInput = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (nameInput.current && ageInput.current && emailInput.current) {
      console.log(nameInput.current.value);
      console.log(ageInput.current.value);
      console.log(emailInput.current.value);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        className="border"
        ref={nameInput}
        type="text"
        name="name"
        placeholder="Name"
      />
      <input
        className="border"
        ref={ageInput}
        type="number"
        name="age"
        placeholder="Age"
      />
      <input
        className="border"
        ref={emailInput}
        type="email"
        name="email"
        placeholder="Email"
      />
      <input
        className="border"
        type="submit"
        name="submit"
        placeholder="Submit"
      />
    </form>
  )
}

export default UncontrolledForm