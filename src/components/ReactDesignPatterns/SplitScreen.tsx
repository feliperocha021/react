import React from "react";

interface SplitScreenProps {
  leftWeight: number;
  rightWeight: number;
  children: React.ReactNode;
}

const SplitScreen = ({ leftWeight, rightWeight, children }: SplitScreenProps) => {
  const [left, rigth] = React.Children.toArray(children);

  const leftWidth = `${leftWeight}rem`;
  const rightWidth = `${rightWeight}rem`

  return (
    <section className="flex w-screen">
      <div style={{ width: `${leftWidth}` }}>{left}</div>
      <div style={{ width: `${rightWidth}` }}>{rigth}</div>
    </section>
  )
}

export default SplitScreen