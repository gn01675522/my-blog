import { cn } from "../../../../../shared/utils/utils";

import type { FC } from "react";

type PropsType = {
  onClick: () => void;
  id?: string;
  className?: string;
};

const Hamburger: FC<PropsType> = ({ onClick, id = "hamburger", className }) => {
  const combinedClasses = cn(
    "w-4 h-3.75 flex flex-col gap-0.75 cursor-pointer bg-secondary",
    className
  );

  return (
    <button className={combinedClasses} onClick={onClick} id={id}>
      {Array.from({ length: 3 }).map((_, i) => (
        <span key={i} className="w-4 h-0.75 bg-white" />
      ))}
    </button>
  );
};

export default Hamburger;
