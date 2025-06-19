import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "../assets/css/forumTable.css";
import {
  useGetCategoryGroupMutation,
  useGetTopicsByIdMutation,
} from "../features/forum/api";
import ForumDetail from "../pages/Forums/forumDetail.js";

export default function ForumTable() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedThreadId, setSelectedThreadId] = useState(null);
  const [showAllThreads, setShowAllThreads] = useState(false);

  const [GetCategory] = useGetCategoryGroupMutation();
  const [getTopicById] = useGetTopicsByIdMutation();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await GetCategory();
        const fetched = response?.data?.categories;
        setCategories(fetched && fetched.length > 0 ? fetched : []);
      } catch (error) {
        console.error(error);
        setCategories([]);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  const handleTopicClick = async (categoryId, topicId) => {
    try {
      const response = await getTopicById(topicId);
      const data = response?.data;
      if (data) {
        setSelectedCategoryId(categoryId);
        setSelectedTopic(data);
        setShowAllThreads(false);
      }
    } catch (err) {
      console.error("Failed to fetch topic threads", err);
    }
  };

  const handleBackToForums = () => {
    setSelectedCategoryId(null);
    setSelectedTopic(null);
    setSelectedThreadId(null);
    setShowAllThreads(false);
  };

  const handleBackToThreads = () => {
    setSelectedThreadId(null);
  };

  const selectedCategory = categories.find((c) => c.id === selectedCategoryId);
  const catToShow = selectedCategory || null;

  return (
    <div className="container forum-container my-4">
      {loading ? (
        <div className="d-flex justify-content-center align-items-center mt-4 p-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : selectedThreadId ? (
        <>
          <h2 className="mb-4 mt-4">
            {catToShow?.title} <span>Forums</span>
          </h2>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div className="forum-subTitle">Thread Details</div>
            <button
              className="btn btn-outline-secondary"
              onClick={handleBackToThreads}
            >
              ← Back to Threads
            </button>
          </div>
          <ForumDetail id={selectedThreadId} />
        </>
      ) : selectedTopic ? (
        <>
          <h2 className="mb-4 mt-4">
            {catToShow?.title} <span>Forums</span>
          </h2>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div>
              Topics Name{" "}
              <span className="forum-subTitle">› {selectedTopic.title}</span>
            </div>
            <button
              className="btn btn-outline-secondary"
              onClick={handleBackToForums}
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

            {(selectedTopic.threads || [])
              .slice(0, showAllThreads ? undefined : 5)
              .map((thread, index) => (
                <div
                  key={thread.id}
                  className="forum-table-body cursor-pointer"
                  onClick={() => setSelectedThreadId(thread.id)}
                >
                  <div className="forum-column-1">
                    <h2>{index + 1}</h2>
                  </div>
                  <div className="forum-column-2">
                    <h2>{thread.title}</h2>
                  </div>
                  <div className="forum-column-2">
                    <h2>{new Date(thread.createdDate).toLocaleDateString()}</h2>
                  </div>
                  <div className="forum-column-1 text-center">
                    <h2>{thread.commentCount}</h2>
                  </div>
                  <div className="forum-column-2">
                    <p className="mb-0 fw-semibold">Last updated</p>
                    <small className="text-muted">
                      On {new Date(thread.updatedDate).toLocaleDateString()}{" "}
                      {new Date(thread.updatedDate).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </small>
                  </div>
                </div>
              ))}
          </div>

          {(selectedTopic.threads?.length || 0) > 5 && (
            <div className="text-end mt-3">
              <button
                className="btn btn-text"
                onClick={() => setShowAllThreads(!showAllThreads)}
              >
                {showAllThreads ? t("showLess") : t("seeAll")}
              </button>
            </div>
          )}
        </>
      ) : (
        categories.map((cat) => (
          <div key={cat.id}>
            <h2 className="mb-4 mt-4">
              {cat.title} <span>Forums</span>
            </h2>
            <div className="main-forum-table mb-4">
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

              {(cat.topics || [])
                .slice(0, showAllThreads ? undefined : 4)
                .map((topic, index) => (
                  <div
                    key={topic.id}
                    className="forum-table-body text-black cursor-pointer"
                    onClick={() => handleTopicClick(cat.id, topic.id)}
                  >
                    <div className="forum-column-1">
                      <h2>{index + 1}</h2>
                    </div>
                    <div className="forum-column-2">
                      <h2>{topic.title}</h2>
                      <p>
                        {topic.description?.length > 70
                          ? topic.description.slice(0, 70) + "..."
                          : topic.description}
                      </p>
                    </div>
                    <div className="forum-column-1">
                      <h2>
                        {new Date(topic.createdDate).toLocaleDateString()}
                      </h2>
                    </div>
                    <div className="forum-column-1 text-center">
                      <h2>{topic.threadCount}</h2>
                    </div>
                    <div className="forum-column-2">
                      <p className="mb-0 fw-semibold">Last updated</p>
                      <small className="text-muted">
                        On {new Date(topic.updatedDate).toLocaleDateString()}{" "}
                        {new Date(topic.updatedDate).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </small>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
