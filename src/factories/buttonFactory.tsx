import DangerButton from "../components/ReactDesignPatterns/DangerButton";
import PrimaryButton from "../components/ReactDesignPatterns/PrimaryButton";
import SecondaryButton from "../components/ReactDesignPatterns/SecondaryButton";

const ButtonFactory = (type: string, label: string) => {
  switch (type) {
    case "primary":
      return <PrimaryButton label={label} />;
    case "secondary":
      return <SecondaryButton label={label} />;
    case "danger":
      return <DangerButton label={label} />;
    default:
      return <button>{label}</button>;
  }
};

export default ButtonFactory;