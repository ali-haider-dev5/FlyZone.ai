import React, { useState } from "react";
import { TeamPhotosWrapper, MemberTextWrapper } from "./style";
import AddMedia from "../../../../../assets/images/MediaImg.svg";
import { useTranslation } from "react-i18next";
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

export default function TeamPhotos() {
    const {t} =useTranslation();
  return (
    <TeamPhotosWrapper>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6 col-lg-3 add-media-main">
            <div className="add-media-block d-flex flex-column justify-content-center align-items-center">
              <div className="media-block-img d-flex flex-column align-items-center justify-content-center">
                <img src={AddMedia} alt="Add media" />
              </div>
              <div className="media-text">Add Media Here</div>
            </div>
          </div>

          {members.map((member) => (
            <div key={member.id} className="col-md-6 col-lg-3">
              <div className="media-block">
                <div className="media-img d-flex flex-column align-items-center justify-content-center">
                  <img src={member.image} alt={`Member ${member.id}`} />
                  {member.isPending && (
                    <div className="overlay">
                      <div className="overlay-title">Upload Request</div>
                      <div className="overlay-status">(Pending)</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="load-more-container">
          <div className="line" />
          <button className="load-more-btn">{t("loadMore")}</button>
          <div className="line" />
        </div>
      </div>
    </TeamPhotosWrapper>
  );
}
