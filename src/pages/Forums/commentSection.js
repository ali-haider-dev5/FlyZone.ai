import Avatar from "react-avatar";
export default function ForumDetail({ comments, user }) {
  console.log(comments,"comments")
  return (
    <>
      <div className="container layout-space">
        <div >
          <div className="main-forum-detail1">
            <div className="forum-detail-head d-flex flex-column flex-lg-row justify-content-between">
              <div className="detail-head d-flex align-items-center">
                <p>{comments?.title}</p>
              </div>
            </div>

            <div className="forum-post d-flex flex-column mb-0">
              <div className="thread-section">
                <Avatar
                  src={comments.user?.imageUrl}
                  size="40"
                  name={user?.firstName}
                  round={true}
                />
                <div className="date-sec d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center w-100">
                    <h6 className="mb-0">{comments?.title}</h6>
                  </div>
                    <p className="mb-0">
                      {comments?.createdDate
                        ? new Date(comments.createdDate).toLocaleString([], {
                            year: "numeric",
                            month: "2-digit",
                            day: "2-digit",
                            hour: "2-digit",
                            minute: "2-digit",
                          })
                        : "Loading..."}
                    </p>
                </div>
              </div>
              <div className="post-section-0  d-flex flex-column flex-lg-row gap-2 mt-2">
                <div className="post-sub-section-0 d-flex flex-column align-self-start">
                  <div className="d-flex gap-2">
                    {user?.profile_image ? (
                      <>
                        <img src={user?.profile_image} />
                        <h3>{comments?.user?.firstName}</h3>
                      </>
                    ) : (
                      <div className="d-flex flex-column justify-content-center align-items-center"></div>
                    )}

                    <div className="dec-forum">
                      <p>{comments?.description}</p>
                    </div>
                  </div>
                </div>
              </div>
                  <div className="">
                <img
                  src={comments?.mediaUrl}
                  height="400"
                  alt="thread image"
                  className="object-fit-contain w-100 "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
