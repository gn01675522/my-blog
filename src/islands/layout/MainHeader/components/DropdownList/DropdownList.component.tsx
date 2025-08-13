import { Backdrop } from "../../../../../components";

import type { FC, RefObject } from "react";

type PropsType = {
  ref: RefObject<HTMLUListElement | null>;
};

const DropdownList: FC<PropsType> = ({ ref }) => {
  return (
    <Backdrop className="absolute flex top-0 left-0 justify-center items-center">
      <ul ref={ref}>
        <li className="text-white">etesetes</li>
      </ul>
    </Backdrop>
  );
};

export default DropdownList;
