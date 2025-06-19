import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  useGetTypesMutation,
  useGetByIdCategoryMutation,
} from "../features/forum/api";
import "../assets/css/forumTable.css";

import ForumDetail from "../pages/Forums/forumDetail.js";

const dummyTypes = [
  {
    id: "type1",
    title: "Shark Depredation",
    categories: Array.from({ length: 5 }).map((_, i) => ({
      id: `cat${i + 1}`,
      title: `Topic${i + 1}`,
      description:
        "Share your Boat Show and family friendly fishing photos and updates here.",
      createdDate: new Date("2025-12-02T00:00:00Z").toISOString(),
      threads: 12,
      lastUpdate: {
        message: "New update for the Simrad NSX",
        time: new Date("2025-12-02T15:07:00Z").toISOString(),
      },
    })),
  },
  {
    id: "type2",
    title: "Tech & Gear",
    categories: Array.from({ length: 6 }).map((_, i) => ({
      id: `cat${i + 6}`,
      title: `Tech Topic ${i + 1}`,
      description: "Discuss tech setups, electronics, and gear upgrades.",
      createdDate: new Date("2025-12-01T00:00:00Z").toISOString(),
      threads: 9,
      lastUpdate: {
        message: "Lowrance sonar configuration shared",
        time: new Date("2025-12-03T13:45:00Z").toISOString(),
      },
    })),
  },
];

const dummyThreads = Array.from({ length: 7 }).map((_, i) => ({
  id: "68529999060a326441b2198f",
  title: `Thread ${i + 1}`,
  createdDate: new Date("2025-12-02T00:00:00Z").toISOString(),
  comments: Math.floor(Math.random() * 10) + 1,
  lastUpdate: {
    message: "Updated comment added",
    time: new Date("2025-12-02T15:07:00Z").toISOString(),
  },
}));

export default function ForumTable() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [selectedCategoryByType, setSelectedCategoryByType] = useState({});
  const [showAllByType, setShowAllByType] = useState({});
  const [showAllThreadsByType, setShowAllThreadsByType] = useState({});
  const [GetTypes] = useGetTypesMutation();
  const [types, setTypes] = useState([]);
  const [selectedThreadId, setSelectedThreadId] = useState(null);

  console.log("selectedThreadId", selectedThreadId);

  const GetTypesData = async () => {
    setLoading(true);
    try {
      const response = await GetTypes();
      const fetched = response?.data?.forumTypes;
      setTypes(fetched && fetched.length > 0 ? fetched : dummyTypes);
    } catch (error) {
      console.log(error);
      setTypes(dummyTypes);
    }
    setLoading(false);
  };

  useEffect(() => {
    GetTypesData();
  }, []);

  return (
    <div className="container forum-container mt-4">
      {loading ? (
        <div className="d-flex justify-content-center align-items-center mt-4 p-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : (
        types.map((type) => (
          <div key={type.id}>
            <h2 className="mb-4">
              {type.title} <span>Forums</span>
            </h2>

            {selectedCategoryByType[type.id] ? (
              // <>
              //   <div className="d-flex justify-content-between align-items-center mb-2">
              //     <p className="forum-subTitle">Topics Name</p>
              //     <button
              //       className="btn btn-outline-secondary"
              //       onClick={() => {
              //         const updated = { ...selectedCategoryByType };
              //         delete updated[type.id];
              //         setSelectedCategoryByType(updated);
              //       }}
              //     >
              //       ← Back to Forums
              //     </button>
              //   </div>

              //   <div className="main-forum-table">
              //     <div className="forum-table-head">
              //       <div className="head">
              //         <p>No.</p>
              //       </div>
              //       <div className="head">
              //         <p>Threads</p>
              //       </div>
              //       <div className="head">
              //         <p>Posted Date</p>
              //       </div>
              //       <div className="head">
              //         <p>Comments</p>
              //       </div>
              //       <div className="head">
              //         <p>Last Updated</p>
              //       </div>
              //     </div>

              //     {(showAllThreadsByType[type.id]
              //       ? dummyThreads
              //       : dummyThreads.slice(0, 4)
              //     ).map((thread, index) => (
              //       <div
              //         className="forum-table-body"
              //         onClick={() => setSelectedThreadId(thread.id)}
              //         key={thread.id}
              //       >
              //         <div className="forum-column-1">
              //           <h2>{index + 1}</h2>
              //         </div>
              //         <div className="forum-column-2">
              //           <h2>{thread.title}</h2>
              //         </div>
              //         <div className="forum-column-2">
              //           <h2>
              //             {new Date(thread.createdDate).toLocaleDateString()}
              //           </h2>
              //         </div>
              //         <div className="forum-column-1 text-center">
              //           <h2>{thread.comments}</h2>
              //         </div>
              //         <div className="forum-column-2">
              //           <p className="mb-0 fw-semibold">
              //             {thread.lastUpdate.message}
              //           </p>
              //           <small className="text-muted">
              //             On{" "}
              //             {new Date(
              //               thread.lastUpdate.time
              //             ).toLocaleDateString()}{" "}
              //             {new Date(thread.lastUpdate.time).toLocaleTimeString(
              //               [],
              //               { hour: "2-digit", minute: "2-digit" }
              //             )}
              //           </small>
              //         </div>
              //       </div>
              //     ))}
              //   </div>

              //   {dummyThreads.length > 5 && (
              //     <div className="text-end mt-3">
              //       <button
              //         className="btn btn-text"
              //         onClick={() =>
              //           setShowAllThreadsByType((prev) => ({
              //             ...prev,
              //             [type.id]: !prev[type.id],
              //           }))
              //         }
              //       >
              //         {showAllThreadsByType[type.id]
              //           ? t("showLess")
              //           : t("seeAll")}
              //       </button>
              //     </div>
              //   )}
              // </>
              <>
                {selectedThreadId ? (
                  <>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div className="forum-subTitle">Thread Details</div>
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => setSelectedThreadId(null)}
                      >
                        ← Back to Threads
                      </button>
                    </div>

                    <ForumDetail id={selectedThreadId} />
                  </>
                ) : (
                  <>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div className="forum-subTitle">Topics Name</div>
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => {
                          const updated = { ...selectedCategoryByType };
                          delete updated[type.id];
                          setSelectedCategoryByType(updated);
                        }}
                      >
                        ← Back to Forums
                      </button>
                    </div>

                    <div className="main-forum-table">
                      <div className="forum-table-head">
                        <div className="head">
                          <p>No.</p>
                        </div>
                        <div className="head">
                          <p>Threads</p>
                        </div>
                        <div className="head">
                          <p>Posted Date</p>
                        </div>
                        <div className="head">
                          <p>Comments</p>
                        </div>
                        <div className="head">
                          <p>Last Updated</p>
                        </div>
                      </div>

                      {(showAllThreadsByType[type.id]
                        ? dummyThreads
                        : dummyThreads.slice(0, 4)
                      ).map((thread, index) => (
                        <div
                          className="forum-table-body"
                          onClick={() => setSelectedThreadId(thread.id)}
                          key={thread.id}
                        >
                          <div className="forum-column-1">
                            <h2>{index + 1}</h2>
                          </div>
                          <div className="forum-column-2">
                            <h2>{thread.title}</h2>
                          </div>
                          <div className="forum-column-2">
                            <h2>
                              {new Date(
                                thread.createdDate
                              ).toLocaleDateString()}
                            </h2>
                          </div>
                          <div className="forum-column-1 text-center">
                            <h2>{thread.comments}</h2>
                          </div>
                          <div className="forum-column-2">
                            <p className="mb-0 fw-semibold">
                              {thread.lastUpdate.message}
                            </p>
                            <small className="text-muted">
                              On{" "}
                              {new Date(
                                thread.lastUpdate.time
                              ).toLocaleDateString()}{" "}
                              {new Date(
                                thread.lastUpdate.time
                              ).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </small>
                          </div>
                        </div>
                      ))}
                    </div>

                    {dummyThreads.length > 5 && (
                      <div className="text-end mt-3">
                        <button
                          className="btn btn-text"
                          onClick={() =>
                            setShowAllThreadsByType((prev) => ({
                              ...prev,
                              [type.id]: !prev[type.id],
                            }))
                          }
                        >
                          {showAllThreadsByType[type.id]
                            ? t("showLess")
                            : t("seeAll")}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </>
            ) : (
              <div className="mb-4 main-forum-table">
                <div className="forum-table-head">
                  <div className="head">
                    <p>No.</p>
                  </div>
                  <div className="head">
                    <p>Topics</p>
                  </div>
                  <div className="head">
                    <p>Posted date</p>
                  </div>
                  <div className="head">
                    <p>Threads</p>
                  </div>
                  <div className="head">
                    <p>Last Updated</p>
                  </div>
                </div>

                {(showAllByType[type.id]
                  ? type.categories
                  : type.categories.slice(0, 4)
                ).map((forum, index) => (
                  <div
                    key={forum.id}
                    className="forum-table-body text-black cursor-pointer"
                    onClick={() =>
                      setSelectedCategoryByType((prev) => ({
                        ...prev,
                        [type.id]: forum,
                      }))
                    }
                  >
                    <div className="forum-column-1">
                      <h2>{index + 1}</h2>
                    </div>
                    <div className="forum-column-2">
                      <h2>{forum.title}</h2>
                      <p>
                        {forum.description?.length > 70
                          ? forum.description.slice(0, 70) + "..."
                          : forum.description}
                      </p>
                    </div>
                    <div className="forum-column-1">
                      <h2>
                        {new Date(forum.createdDate).toLocaleDateString()}
                      </h2>
                    </div>
                    <div className="forum-column-1 text-center">
                      <h2>{forum.threads}</h2>
                    </div>
                    <div className="forum-column-2">
                      <p className="mb-0 fw-semibold">
                        {forum.lastUpdate.message}
                      </p>
                      <small className="text-muted">
                        On{" "}
                        {new Date(forum.lastUpdate.time).toLocaleDateString()}{" "}
                        {new Date(forum.lastUpdate.time).toLocaleTimeString(
                          [],
                          { hour: "2-digit", minute: "2-digit" }
                        )}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {type.categories.length > 4 && !selectedCategoryByType[type.id] && (
              <div className="text-end mt-3">
                <button
                  className="btn btn-text"
                  onClick={() =>
                    setShowAllByType((prev) => ({
                      ...prev,
                      [type.id]: !prev[type.id],
                    }))
                  }
                >
                  {showAllByType[type.id] ? t("showLess") : t("seeAll")}
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}
