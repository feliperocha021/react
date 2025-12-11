import HocComponent from "../components/ReactDesignPatterns/HocComponent";
import printProps from "../utils/printProps";

const HocComponentWrapper = printProps(HocComponent);

const Hoc = () => {
  return (
    <div>
      <HocComponentWrapper a={1} b="hello" c={{ name: "huxn" }} />
    </div>
  );
}

export default Hoc