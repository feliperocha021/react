const ActionDraft = () => {
  const formAction = (formData: FormData) => {
    const userData = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
    };
    console.log(userData);
  }

  return (
    <form className="flex flex-col items-start" action={formAction}>
      <label htmlFor="name">Name</label>
      <input className="border" type="text" id="name" name="name" />
      <label htmlFor="email">Email</label>
      <input className="border" type="email" name="email" id="email" />
      <label htmlFor="password">Password</label>
      <input className="border" type="password" name="password" id="password" />
      <button className="mt-4 bg-black text-white" type="submit">
        Submit
      </button>
    </form>
  )
}

export default ActionDraft