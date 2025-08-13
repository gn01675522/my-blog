import Hamburger from "../Hamburger/Hamburger.component";
import DropdownList from "../DropdownList/DropdownList.component";
import { useOverlayControl } from "./navbar.hooks";

import type { FC } from "react";

const Navbar: FC = () => {
  const { isDropdownOpen, setIsDropdownOpen, dropDownRef } =
    useOverlayControl();

  const onClickOpenDropdownHandler = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <nav className="flex h-full items-center outline">
      <Hamburger onClick={onClickOpenDropdownHandler} />
      {isDropdownOpen && <DropdownList ref={dropDownRef} />}
    </nav>
  );
};

export default Navbar;
