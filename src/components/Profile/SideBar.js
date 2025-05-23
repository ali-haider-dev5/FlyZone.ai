import React, { useState, useEffect } from "react";
import {
  SidebarWrapper,
  TabButton,
  CollapseButton,
  CloseButton,
} from "./style";
import { RiSideBarFill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";

const Sidebar = ({ profileType, activeTab, setActiveTab }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 768 && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [isOpen]);

  const tabs =
    profileType === "captain"
      ? [
          "My Profile",
          "Tournaments",
          "My Team",
          // "Approval Request",
          "Charter Your Boat",
        ]
      : ["My Profile", "Tournaments", "Charter Your Boat"];

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (window.innerWidth <= 768) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {!isOpen && (
        <CollapseButton onClick={() => setIsOpen(true)}>
          <RiSideBarFill size={24} />
        </CollapseButton>
      )}

      <SidebarWrapper className={isOpen ? "open" : ""}>
        {isOpen && (
          <CloseButton onClick={() => setIsOpen(false)}>
            <IoClose size={24} />
          </CloseButton>
        )}

        {tabs.map((tab) => (
          <TabButton
            key={tab}
            isActive={activeTab === tab}
            onClick={() => handleTabClick(tab)}
          >
            {tab}
          </TabButton>
        ))}
      </SidebarWrapper>
    </>
  );
};

export default Sidebar;
