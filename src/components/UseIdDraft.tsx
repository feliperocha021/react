import { useId } from "react"

const UseIdDraft = () => {
  const emailId = useId();
  const passwordId = useId();
  return (
    <div>
      <label htmlFor={emailId}>Email</label>
      <input type="email" id={emailId}/>

      <br />

      <label htmlFor={passwordId}>Password</label>
      <input type="password" id={passwordId} />
    </div>
  )
}

export default UseIdDraft