import Avatar from "react-avatar";
import {
  Description,
  PostImage,
  UserInfo,
  UserInfoTime,
  UserRow,
} from "./ThreadDetail/style";
export default function ForumDetail({ comments, user }) {
  return (
    <>
      <div>
        <div>
          <div className="main-forum-detail1">
            <div className="forum-detail-head d-flex flex-column flex-lg-row justify-content-between">
              <div className="detail-head d-flex align-items-center">
                <p>
                  Event Forum {">"} {comments?.title}
                </p>
              </div>
            </div>

            {/* <div className="forum-post d-flex flex-column mb-0"> */}
            <UserRow>
              <Avatar
                src={comments.user?.imageUrl}
                size="40"
                name={user?.firstName}
                round={true}
              />
              <div>
                <UserInfo>{comments?.title}</UserInfo>
                <UserInfoTime className="mb-0">
                  {comments?.createdDate
                    ? new Date(comments.createdDate).toLocaleString([], {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "Loading..."}
                </UserInfoTime>
              </div>
            </UserRow>
            {/* <div className="post-section-0  d-flex flex-column flex-lg-row gap-2 mt-2">
                <div className="post-sub-section-0 d-flex flex-column align-self-start">
                  <div className="d-flex gap-2">
                    {user?.profile_image ? (
                      <>
                        <img src={user?.profile_image} alt="profile" />
                        <h3>{comments?.user?.firstName}</h3>
                      </>
                    ) : (
                      <div className="d-flex flex-column justify-content-center align-items-center"></div>
                    )} */}

            <Description>{comments?.description}</Description>
            {/* </div>
                </div>
              </div> */}
            <PostImage
              src={comments?.mediaUrl}
              height="400"
              alt="thread"
              className="object-fit-contain w-100 "
            />
            {/* </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
