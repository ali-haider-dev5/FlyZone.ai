import React, { useEffect, useState, useCallback } from "react";
import OurPodcastWrapper from "./style";
import {
  useGetPodcastsMutation,
  useAddCommentMutation,
} from "../../features/podcasts/api";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import Avatar from "react-avatar";
import { useNavigate, useLocation } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";

const SearchBar = ({ value, onChange, onSearch, placeholder }) => (
  <div className="search-bar d-flex flex-row">
    <div className="search-input">
      <input
        type="text"
        className="form-control"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
      />
    </div>
    <div className="border-search d-flex justify-content-center align-items-center">
      <button onClick={onSearch}>
        <IoSearchOutline size={24} color="#0584FA" />
      </button>
    </div>
  </div>
);

const PodcastVideo = ({ url, title }) => {
  return (
    <div className="podcast-video">
      <iframe
        src={url}
        key={url}
        frameBorder="0"
        allowFullScreen
        title={title}
      />
    </div>
  );
};

const CommentList = ({ comments, localeOptions, noCommentsText }) => (
  <div className="all-comments">
    {comments && comments.length > 0 ? (
      comments.map((c, idx) => (
        <div key={idx} className="single-comment d-flex flex-column">
          <div className="d-flex flex-row justify-content-start align-items-center gap-3">
            <Avatar
              size="30"
              name={c.user?.firstName}
              src={c.user?.imageUrl}
              round
            />
            <div className="profile-name">
              {c.user?.firstName} {c.user?.lastName}
            </div>
            <div className="comment-time">
              {new Date(c.createdAt).toLocaleTimeString([], localeOptions)}
            </div>
          </div>
          <div className="comment-text text-start">{c.comment}</div>
        </div>
      ))
    ) : (
      <div className="no-comments text-center p-4">{noCommentsText}</div>
    )}
  </div>
);

const CommentForm = ({
  text,
  onChange,
  onSubmit,
  disabled,
  placeholder,
  sendText,
}) => (
  <div className="comment-text-field d-flex flex-column justify-content-center">
    <textarea
      className="add-comment"
      placeholder={placeholder}
      rows={2}
      value={text}
      onChange={onChange}
    />
    <div className="comment-banner d-flex flex-row justify-content-end">
      <div className="d-flex flex-row align-items-center gap-2 gap-lg-4">
        <button className="w-100" onClick={onSubmit} disabled={disabled}>
          <span className="ms-auto">{sendText}</span>
        </button>
      </div>
    </div>
  </div>
);

const PodcastTiles = ({ items, onSelect, tileClass }) => (
  <div className={tileClass}>
    {items.map((p) => (
      <div
        key={p.id}
        className="col-12 col-sm-6 col-md-4 position-relative tile"
        onClick={() => onSelect(p)}
        style={{ cursor: "pointer" }}
      >
        <iframe
          src={p.podcastUrl}
          frameBorder="0"
          allowFullScreen
          title={p.title}
          style={{ pointerEvents: "none" }}
        />
      </div>
    ))}
  </div>
);

const OurPodcast = () => {
  const { t } = useTranslation();
  const [getPodcasts] = useGetPodcastsMutation();
  const [addComment] = useAddCommentMutation();
  const user = useSelector((s) => s.user?.user);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isPage = pathname === "/podcasts";

  const [all, setAll] = useState([]);
  const [selected, setSelected] = useState(null);
  const [sending, setSending] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState(null);

  const localeOpts = { hour: "2-digit", minute: "2-digit" };

  const load = useCallback(async () => {
    try {
      const res = await getPodcasts().unwrap();
      setAll(Array.isArray(res.podcasts) ? res.podcasts : []);
    } catch (e) {
      console.error(e);
    }
  }, [getPodcasts]);

  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => {
    if (!selected && all.length) {
      setSelected(all[0]);
    } else if (selected) {
      const updated = all.find((p) => p.id === selected.id);
      if (updated && updated !== selected) setSelected(updated);
    }
  }, [all, selected]);
  useEffect(() => {
    const id = setInterval(load, 60000);
    return () => clearInterval(id);
  }, [load]);

  const sorted = [...all].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  const list = filtered ?? sorted;
  const others = sorted.filter((p) => p.id !== selected?.id).slice(0, 3);
  const watch = sorted.slice(0, 3);
  const popular = sorted.slice(3, 6);
  const searchResults = filtered?.slice(0, 3) || [];

  const onSearch = () => {
    const q = search.trim().toLowerCase();
    if (q) {
      const res = sorted.filter((p) => p.title.toLowerCase().includes(q));
      setFiltered(res);
    } else {
      setFiltered(null);
    }
  };

  const handleSearchSelect = (p) => {
    setSelected(p);
    setFiltered(null);
    setSearch("");
  };

  const onSend = async () => {
    if (!commentText.trim() || sending) return;
    setSending(true);
    try {
      await addComment({
        podcastId: selected.id,
        userId: user?.id,
        comment: commentText.trim(),
      }).unwrap();
      setCommentText("");
      load();
    } catch (e) {
      console.error(e);
    }
    setSending(false);
  };

  return (
    <OurPodcastWrapper>
      <div
        className={`text-center d-flex flex-column justify-content-center align-items-center ${
          !isPage ? "our-podcast-main" : ""
        }`}
      >
        <div className="container">
          <h1
            className="leaderboard-h1 mb-4"
            onClick={() => navigate("/podcasts")}
            style={{ cursor: "pointer" }}
          >
            {t("turnIntro")} <span>{t("ourPodcast")}</span>
          </h1>
          {!isPage ? (
            <p>{t("prodcastPara")}</p>
          ) : (
            <>
              <p className="podcast-para">{t("podcastPagePara")}</p>
              <SearchBar
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onSearch={onSearch}
                placeholder="Search for Specific podcast"
              />
              {searchResults.length > 0 && (
                <>
                  <h1 className="podcast-sub-heading container-lg">
                    Search <span>Results</span>
                  </h1>
                  <PodcastTiles
                    items={searchResults}
                    onSelect={handleSearchSelect}
                    tileClass="row container-lg podcast-page-tiles   mb-5"
                  />
                </>
              )}
            </>
          )}
        </div>
        <div
          className={`container-lg d-flex flex-column flex-xl-row ${
            !isPage ? "podcast-container" : "mt-5 podcast-page-container"
          }`}
        >
          {selected && (
            <PodcastVideo url={selected.podcastUrl} title={selected.title} />
          )}

          <div
            className={`d-flex flex-column ${
              !isPage ? "comment-main" : "comment-page-main"
            }`}
          >
            <div className="comment-header d-flex flex-row">
              <div className="comment-title-main">
                <div className="comment-title">{t("comments")}</div>
                <div className="comment-paragraph">
                  {selected?.commentCount || 0} {t("comments")}
                </div>
              </div>
            </div>
            <CommentList
              comments={selected?.comments}
              localeOptions={localeOpts}
              noCommentsText={t("firstcomment")}
            />
            <CommentForm
              text={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onSubmit={onSend}
              disabled={sending}
              placeholder={t("typecomment")}
              sendText={t("send")}
            />
          </div>
        </div>

        {!isPage && others.length > 0 && (
          <>
            <div className="d-flex container-lg flex-column flex-xl-row justify-content-around align-items-center podcast-tiles">
              <PodcastTiles
                items={others}
                onSelect={setSelected}
                tileClass={
                  "podcast-tiles d-flex flex-column flex-lg-row justify-content-between align-items-center gap-5 gap-lg-0"
                }
              />
            </div>

            <div className="d-flex justify-content-center ">
              <button
                className="btn btn-outline-primary see-all-btn"
                onClick={() => navigate("/podcasts")}
              >
                See All
              </button>
            </div>
          </>
        )}

        {isPage && (
          <>
            <h1 className="podcast-sub-heading container-lg">
              {t("Your")} <span>{t("Watch List")}</span>
            </h1>
            <PodcastTiles
              items={watch}
              onSelect={setSelected}
              tileClass=" row container-lg podcast-page-tiles "
            />
            <h1 className="podcast-sub-heading container-lg">
              {t("Popular")} <span>{t("Podcast")}</span>
            </h1>
            <PodcastTiles
              items={popular}
              onSelect={setSelected}
              tileClass=" row container-lg podcast-page-tiles mb-5"
            />
          </>
        )}
      </div>
    </OurPodcastWrapper>
  );
};

export default OurPodcast;
