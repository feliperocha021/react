import { useActionState } from "react"

const increment = async (prevState: number, formData: FormData) => {
  console.log(formData.get("name"));
  return prevState + 1;
}

const UseActionStateDraft = () => {
  const [state, formAction] = useActionState(increment, 0);
  return (
    <form>
      <h1 className="text-3xl">{state}</h1>
      <button className="bg-teal-300 p-2" formAction={formAction}>
        Increment
      </button>
      <br />
      <input className="border-2" type="text" name="name" placeholder="Please enter your name" />
    </form>
  )
}

export default UseActionStateDraft