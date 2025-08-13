import { useState, useEffect, useRef } from "react";

export const useOverlayControl = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropDownRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (
        dropDownRef.current &&
        !dropDownRef.current.contains(target) &&
        !target.closest("#hamburger")
      ) {
        setIsDropdownOpen(false);
      }
    };
    const handlePressESC = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsDropdownOpen(false);
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handlePressESC);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handlePressESC);
    };
  }, []);

  return {
    isDropdownOpen,
    setIsDropdownOpen,
    dropDownRef,
  };
};
