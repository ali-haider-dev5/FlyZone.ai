import React from "react";
import { TeamDetailsTabsWrapper } from "./style";
import PaymentSummary from "./PaymentCategories";
import TeamMembers from "./TeamMembers";
import TeamPhotos from "./TeamPhotos";

function TeamDetailsTabs() {
  return (
    <TeamDetailsTabsWrapper>
      <div className="team-details-tabs-main">
        <ul
          class=" nav nav-pills mb-3 d-flex  flex-column flex-sm-row chat-header-tabs team-details-header"
          id="pills-tab"
          role="tablist"
        >
          <li class="nav-item" role="presentation">
            <button
              class="nav-link active"
              style={{ color: "#8F9099" }}
              id="pills-home-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-home"
              type="button"
              role="tab"
              aria-controls="pills-home"
              aria-selected="true"
            >
              Categories & Payments
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link tab"
              id="pills-profile-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-profile"
              type="button"
              role="tab"
              aria-controls="pills-profile"
              aria-selected="false"
            >
              Team Members
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link tab"
              id="pills-contact-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-contact"
              type="button"
              role="tab"
              aria-controls="pills-contact"
              aria-selected="false"
            >
              Team Photos
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link tab"
              id="pills-contact-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-contact"
              type="button"
              role="tab"
              aria-controls="pills-contact"
              aria-selected="false"
            >
              Team Catch List
            </button>
          </li>
        </ul>
        <div class="tab-content" id="pills-tabContent">
          <div
            class="tab-pane fade show active"
            id="pills-home"
            role="tabpanel"
            aria-labelledby="pills-home-tab"
          >
            <PaymentSummary />
          </div>
          <div
            class=" tab-pane fade"
            id="pills-profile"
            role="tabpanel"
            aria-labelledby="pills-profile-tab"
          >
            <TeamMembers />
          </div>
          <div
            class="tab-pane fade"
            id="pills-contact"
            role="tabpanel"
            aria-labelledby="pills-contact-tab"
          >
            <TeamPhotos />
          </div>
        </div>
      </div>
    </TeamDetailsTabsWrapper>
  );
}

export default TeamDetailsTabs;
