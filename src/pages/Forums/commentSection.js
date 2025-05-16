import Avatar from "react-avatar";
export default function ForumDetail({ comments, user }) {
  return (
    <>
      <div className="container layout-space">
        <div >
          <div className="main-forum-detail1">
            <div className="forum-detail-head d-flex flex-column flex-lg-row justify-content-between">
              <div className="detail-head d-flex align-items-center">
                <p>Event Forum &gt; {comments?.title}</p>
              </div>
            </div>

            <div className="forum-post d-flex flex-column">
              <div className="thread-section">
                <Avatar
                  src={user?.imageUrl}
                  size="67"
                  name={user?.firstName}
                  round={true}
                />
                <div className="date-sec d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center w-100">
                    <h5 className="mb-0">{comments?.title}</h5>
                  </div>
                  <div className="d-flex gap-2">
                    <p>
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
                  src={comments?.user?.imageUrl}
                  width="250"
                  alt="thread image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
