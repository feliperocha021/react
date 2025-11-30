import { Suspense } from "react";
import UseDraft from "../components/UsevsEffectDraft";

const UsevsEffect = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <UseDraft />
    </Suspense>
  );
}

export default UsevsEffect