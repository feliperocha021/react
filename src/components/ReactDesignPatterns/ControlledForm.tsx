import { useState, type FormEvent } from "react";

const ControlledForm = () => {
  const [name, setName] = useState<string>("");
  const [age, setAge] = useState<number>(0);
  const [email, setEmail] = useState<string>("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (name && age && email) {
      console.log(name);
      console.log(age);
      console.log(email);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
      className="border"
      type="text"
      name="name"
      placeholder="Name"
      value={name}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
      />
      <input
      className="border"
      type="number"
      name="age"
      placeholder="Age"
      value={age}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAge(Number(e.target.value))}
      />
      <input
      className="border"
      type="email"
      name="email"
      placeholder="Email"
      value={email}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  )
}

export default ControlledForm