import React, { useMemo, useState, useRef, useEffect } from "react";
import { ApprovalRequestWrapper } from "./style";
import { useTranslation } from "react-i18next";
import Table from "../../Table";
import {
  ProfileSwitch,
  ProfileSwitchButton,
  ProfileSwitchMenu,
  ProfileSwitchItem,
  RejectButton,
  ApproveButton,
  DataTab,
  DataImages,
  OverlayImage,
  ModalImageGrid,
  ModalImage,
  ModalClose,
  ModalFooter,
} from "./style";
import Modal from "../../../components/Modal/index";
import { IoMdArrowDropdown } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import AprooveImage1 from "../../../assets/images/flyzone-memories-2.jpg";
import AprooveImage2 from "../../../assets/images/flyzone-memories-3.jpg";
import AprooveImage3 from "../../../assets/images/flyzone-memories-4.jpg";
import AprooveImage4 from "../../../assets/images/flyzone-memories-5.jpg";
import AprooveImage5 from "../../../assets/images/flyzone-memories-6.jpg";
import AprooveImage6 from "../../../assets/images/flyzone-memories-7.png";
import AprooveImage7 from "../../../assets/images/flyzone-memories-8.jpg";

const OPTIONS = [{ key: "captain", label: "Select A Team" }];

function ApprovalRequest({ profileType: initialType = "captain" }) {
    const {t} =useTranslation();
  const [open, setOpen] = useState(false);
  const [profileType, setProfileType] = useState(initialType);
  const ref = useRef(null);
  const [modalImages, setModalImages] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const handleApprove = (id) => {
    console.log(`Approved request with id: ${id}`);
  };

  const handleReject = (id) => {
    console.log(`Rejected request with id: ${id}`);
  };

  const openModal = (images) => {
    setModalImages(images);
    setShowModal(true);
  };

  const closeModal = () => setShowModal(false);

  const columns = useMemo(() => [
    { Header: "Sr. #", accessor: "sr" },
    {
      Header: "Member Name",
      accessor: "memberName",
    },
    { Header: "Data Type", accessor: "dataType" },
    {
      Header: "Data",
      accessor: "images",
      Cell: ({ row }) => (
        <div className="d-flex justify-content-center align-items-center">
          <DataTab>
            {row.original.images.slice(0, 4).map((img, idx) => (
              <DataImages key={idx} src={img} alt={`img-${idx}`} idx={idx} />
            ))}
            {row.original.images.length > 4 && (
              <OverlayImage
                src={row.original.images[4]}
                count={row.original.images.length - 4}
              />
            )}
          </DataTab>
          <span
            style={{ cursor: "pointer" }}
            onClick={() => openModal(row.original.images)}
          >
                  {t('seeAll')}
          </span>
        </div>
      ),
    },
    {
      Header: "Action",
      accessor: "action",
      Cell: ({ row }) => (
        <div className="d-flex justify-content-center gap-2">
          <RejectButton onClick={() => handleReject(row.original.id)}>
            Reject
          </RejectButton>
          <ApproveButton onClick={() => handleApprove(row.original.id)}>
            Approve
          </ApproveButton>
        </div>
      ),
    },
  ]);
  const requests = useMemo(
    () => [
      {
        id: "1",
        sr: 1,
        memberName: "Pirates",
        dataType: "Image",
        images: [
          AprooveImage1,
          AprooveImage2,
          AprooveImage3,
          AprooveImage4,
          AprooveImage5,
          AprooveImage6,
          AprooveImage7,
        ],
      },
      {
        id: "2",
        sr: 2,
        memberName: "Pirates",
        dataType: "Image",
        images: [
          AprooveImage1,
          AprooveImage2,
          AprooveImage3,
          AprooveImage4,
          AprooveImage5,
          AprooveImage6,
        ],
      },
      {
        id: "3",
        sr: 3,
        memberName: "Pirates",
        dataType: "Image",
        images: [
          AprooveImage1,
          AprooveImage2,
          AprooveImage3,
          AprooveImage4,
          AprooveImage5,
          AprooveImage6,
        ],
      },
    ],
    []
  );

  useEffect(() => {
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const currentLabel = OPTIONS.find((o) => o.key === profileType)?.label;
  return (
    <ApprovalRequestWrapper>
      <div className="team-banner">
        <div className=" team-headings d-flex flex-row align-items-center justify-content-between">
          <div>
            <div className="team-title">Approval Request</div>
            <div className="team-content">
              Here you can approved the requests from your team members
            </div>
          </div>

          <ProfileSwitch ref={ref}>
            <ProfileSwitchButton onClick={() => setOpen((o) => !o)}>
              {currentLabel}
              <IoMdArrowDropdown color="#4285f4" size={24} />
            </ProfileSwitchButton>
            {open && (
              <ProfileSwitchMenu>
                {OPTIONS.map((opt) => (
                  <ProfileSwitchItem
                    key={opt.key}
                    onClick={() => {
                      setProfileType(opt.key);
                      setOpen(false);
                    }}
                  >
                    {opt.label}
                  </ProfileSwitchItem>
                ))}
              </ProfileSwitchMenu>
            )}
          </ProfileSwitch>
        </div>
        <Table
          columns={columns}
          data={requests}
          heightClassName="custom-table-responsive"
          tableType="ApprovalTeam"
          disableContainer={true}
        />

        <Modal
          show={showModal}
          handleClose={closeModal}
          handleSave={() => {
            closeModal();
          }}
          centered={true}
          size="lg"
        >
          <ModalClose onClick={closeModal}>
            <IoClose size={24}></IoClose>
          </ModalClose>
          <ModalImageGrid>
            {modalImages.map((img, idx) => (
              <ModalImage key={idx} src={img} />
            ))}
          </ModalImageGrid>
          <ModalFooter>
            <RejectButton>Reject</RejectButton>
            <ApproveButton>Approve</ApproveButton>
          </ModalFooter>
        </Modal>
      </div>
    </ApprovalRequestWrapper>
  );
}

export default ApprovalRequest;
