import React, { useState } from "react";
import Table from "../Table";

const LeaderboardTable = ({
  tabs,
  columnsMap,
  dataMap,
  pageType = "full",
  disableManualHeight = false,
}) => {
  const [activeTab, setActiveTab] = useState(tabs[0]?.key || "");

  const currentColumns = columnsMap[activeTab] || [];
  const currentData = dataMap[activeTab] || [];

  const heightClassName =
    pageType === "home" && !disableManualHeight
      ? "manual-height"
      : "load-manual-height";

  return (
    <div
      className={`table-section table-body ${
        pageType === "home" ? " " : " container mb-2"
      }`}
    >
      <div className="leader-board-header d-flex flex-column flex-lg-row gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`${activeTab === tab.key ? "active-tab" : ""} ${
              pageType === "home"
                ? "leader-board-dates "
                : "leader-board-dates-full"
            }`}
            style={{
              width: `${100 / tabs.length}%`,
            }}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="table-row mt-2">
        <Table
          columns={currentColumns}
          data={currentData}
          isEditable={false}
          isDeletable={false}
          heightClassName={heightClassName}
        />
      </div>
    </div>
  );
};

export default LeaderboardTable;
