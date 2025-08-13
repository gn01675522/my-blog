import { cn } from "../../shared/utils/utils";

import type { FC, ReactNode } from "react";

type PropsType = {
  children: ReactNode;
  className?: string;
};

const Backdrop: FC<PropsType> = ({ children, className }) => {
  const combinedClass = cn("w-screen h-screen bg-secondary", className);

  return <div className={combinedClass}>{children}</div>;
};

export default Backdrop;
