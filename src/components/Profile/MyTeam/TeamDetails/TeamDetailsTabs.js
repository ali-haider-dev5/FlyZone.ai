import React from "react";
import { TeamDetailsTabsWrapper } from "./style";
import PaymentSummary from "./PaymentCategories";
import TeamMembers from "./TeamMembers";
import TeamPhotos from "./TeamPhotos";
import LeaderBoard from "../../../../pages/LeaderBoard/index";

function TeamDetailsTabs() {
  return (
    <TeamDetailsTabsWrapper>
      <div className="team-details-tabs-main">
        <ul
          class=" nav nav-pills mb-3 d-flex  flex-column flex-sm-row chat-header-tabs team-details-header"
          id="pills-tab"
          role="tablist"
        >
          {/* <li class="nav-item" role="presentation">
            <button
              class="nav-link active"
              style={{ color: "#8F9099" , textAlign : 'center' }}
              id="pills-payment-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-payment"
              type="button"
              role="tab"
              aria-controls="pills-payment"
              aria-selected="true"
            >
              Categories & Payments
            </button>
          </li> */}
          <li class="nav-item" role="presentation">
            <button
              class="nav-link active"
              id="pills-members-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-members"
              type="button"
              role="tab"
              aria-controls="pills-members"
              aria-selected="false"
            >
              Team Members
            </button>
          </li>
          <li class="nav-item" role="presentation">
            <button
              class="nav-link tab"
              id="pills-photos-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-photos"
              type="button"
              role="tab"
              aria-controls="pills-photos"
              aria-selected="false"
            >
              Team Photos
            </button>
          </li>
          {/* <li class="nav-item" role="presentation">
            <button
              class="nav-link tab"
              id="pills-list-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-list"
              type="button"
              role="tab"
              aria-controls="pills-list"
              aria-selected="false"
            >
              Team Catch List
            </button>
          </li> */}
        </ul>
        <div class="tab-content" id="pills-tabContent">
          {/* <div
            class="tab-pane fade show active"
            id="pills-payment"
            role="tabpanel"
            aria-labelledby="pills-payment-tab"
          >
            <PaymentSummary />
          </div> */}
          <div
            class=" tab-pane fade show active"
            id="pills-members"
            role="tabpanel"
            aria-labelledby="pills-members-tab"
          >
            <TeamMembers />
          </div>
          <div
            class="tab-pane fade"
            id="pills-photos"
            role="tabpanel"
            aria-labelledby="pills-photos-tab"
          >
            <TeamPhotos />
          </div>
          {/* <div
            class="tab-pane fade"
            id="pills-list"
            role="tabpanel"
            aria-labelledby="pills-list-tab"
          >
            <LeaderBoard
              label
              chatBox
              defaultChatState={false}
              pageType="home"
            />
          </div> */}
        </div>
      </div>
    </TeamDetailsTabsWrapper>
  );
}

export default TeamDetailsTabs;
