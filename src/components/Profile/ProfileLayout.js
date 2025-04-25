import React, { useState } from "react";
import Sidebar from "./SideBar";
import MainContent from "./MainContent";
import { LayoutWrapper, ContentArea, PageWrapper } from "./style";

const ProfileLayout = ({ profileType }) => {
  const [activeTab, setActiveTab] = useState("My Profile");

  return (
    <PageWrapper>
      <LayoutWrapper>
        <Sidebar
          profileType={profileType}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <ContentArea>
          <MainContent activeTab={activeTab} profileType={profileType} />
        </ContentArea>
      </LayoutWrapper>
    </PageWrapper>
  );
};

export default ProfileLayout;
