import React, { useState } from "react";
import { TeamMembersWrapper, MemberTextWrapper } from "./style";
import AddMember from "../../../../../assets/images/add-member.svg";

import MemberImage1 from "../../../../../assets/images/MemberImg1.png";
import MemberImage2 from "../../../../../assets/images/MemberImg2.png";
import MemberImage3 from "../../../../../assets/images/MemberImg3.png";
import MemberImage4 from "../../../../../assets/images/MemberImg4.png";

const members = [
  {
    id: 1,
    name: "Salman Alakeel",
    email: "abosalman1@gmail.com",
    role: "angler",
    image: MemberImage1,
    isPending: true,
  },
  {
    id: 2,
    name: "Salman Alakeel",
    email: "abosalman1@gmail.com",
    role: "angler",
    image: MemberImage2,
    isPending: false,
  },
  {
    id: 3,
    name: "Salman Alakeel",
    email: "abosalman1@gmail.com",
    role: "angler",
    image: MemberImage3,
    isPending: false,
  },
  {
    id: 4,
    name: "Salman Alakeel",
    email: "abosalman1@gmail.com",
    role: "angler",
    image: MemberImage4,
    isPending: false,
  },
  {
    id: 5,
    name: "Salman Alakeel",
    email: "abosalman1@gmail.com",
    role: "angler",
    image: MemberImage2,
    isPending: false,
  },
  {
    id: 6,
    name: "Salman Alakeel",
    email: "abosalman1@gmail.com",
    role: "angler",
    image: MemberImage2,
    isPending: false,
  },
  {
    id: 7,
    name: "Salman Alakeel",
    email: "abosalman1@gmail.com",
    role: "angler",
    image: MemberImage2,
    isPending: false,
  },
];

export default function TeamMembers() {
  return (
    <TeamMembersWrapper>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6 col-lg-3 add-member-main">
            <div className="add-member-block d-flex flex-column justify-content-center align-items-center">
              <div className="member-block-img d-flex flex-column align-items-center justify-content-center">
                <img src={AddMember} alt="Add Member" />
              </div>
              <div className="member-text">Add New Member Here</div>
            </div>
          </div>

          {members.map((member) => (
            <div key={member.id} className="col-md-6 col-lg-3">
              <div className="member-block">
                <div className="member-img d-flex flex-column align-items-center justify-content-center">
                  <img src={member.image} alt={`Member ${member.id}`} />
                  {member.isPending && (
                    <div className="overlay">
                      <div className="overlay-title">Invitation Request</div>
                      <div className="overlay-status">(Pending)</div>
                    </div>
                  )}
                </div>
                <MemberTextWrapper>
                  {member.name}
                  <div className="member-email">{member.email}</div>
                  <div className="member-role">({member.role})</div>
                </MemberTextWrapper>
              </div>
            </div>
          ))}
        </div>
      </div>
    </TeamMembersWrapper>
  );
}
