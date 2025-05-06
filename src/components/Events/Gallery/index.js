import React, { useState, useEffect, useCallback, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Modal } from "react-bootstrap";
import EventsNavbar from "../../EventsNavbar";
import EventInformationBg from "../../../assets/images/event-informat-bg.png";
import Line from "../../../assets/images/line.png";
import { useGetSocialEventsMutation } from "../../../features/FlyzoneMemories/api";

const Loader = () => (
  <div className="loader-container">
    <span className="loader"></span>
  </div>
);

export default function GalleryComponent({ links }) {
  const { pathname } = useLocation();
  const slug = pathname.split("/")[2] || "";

  const [getData] = useGetSocialEventsMutation();
  const [memories, setMemories] = useState([]);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalImage, setModalImage] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const containerRef = useRef(null);

  const eventName = slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  const fetchSocialEvents = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getData();
      const events = Array.isArray(data?.socialEvents) ? data.socialEvents : [];
      setMemories(events);
    } catch (err) {
      console.error(err);
      setMemories([]);
    } finally {
      setLoading(false);
    }
  }, [getData]);

  useEffect(() => {
    fetchSocialEvents();
  }, [fetchSocialEvents]);

  useEffect(() => {
    const matched = memories
      .filter(
        (evt) =>
          evt.eventName?.trim().toLowerCase() === eventName.trim().toLowerCase()
      )
      .map((evt) => evt.imageURL)
      .filter(Boolean);
    setImages(matched);
  }, [memories, eventName]);

  const basicMasonry = useCallback(() => {
    if (!containerRef.current) return;
    const numCols = 3;
    const colHeights = Array(numCols).fill(0);
    const container = containerRef.current;

    Array.from(container.children).forEach((child, i) => {
      const order = i % numCols;
      child.style.order = `${order}`;
      colHeights[order] += child.clientHeight;
    });

    container.style.height = Math.max(...colHeights) + "px";
  }, []);

  useEffect(() => {
    if (!loading && images.length) {
      setTimeout(() => basicMasonry(), 100);
    }
  }, [basicMasonry, images, loading]);

  const openModal = (src) => {
    setModalImage(src);
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
    setModalImage(null);
  };

  return (
    <div>
      <section className="gallery-section">
        <img className="gallery-bg" src={EventInformationBg} alt="Background" />
        {links && (
          <EventsNavbar
            basePath={`/tournaments/${slug}/gallery`}
            links={links}
          />
        )}
        <div className="container">
          <h1 className="title mt-3">Photo Gallery</h1>
          <div className="d-flex justify-content-center my-3">
            <img className="img-line" src={Line} alt="line" />
          </div>
        </div>
      </section>

      <div className="container mb-4">
        {loading ? (
          <Loader />
        ) : images.length > 0 ? (
          <div
            className="masonry-with-columns"
            id="masonry-with-columns"
            ref={containerRef}
            style={{ display: "flex", flexWrap: "wrap" }}
          >
            {images.map((src, idx) => (
              <div
                key={idx}
                style={{
                  width: `calc(33.333% - 10px)`,
                  margin: "5px",
                  cursor: "pointer",
                }}
                onClick={() => openModal(src)}
              >
                <img
                  src={src}
                  alt={`gallery-${idx}`}
                  className="img-fluid"
                  style={{
                    width: "100%",
                    display: "block",
                    borderRadius: "4px",
                  }}
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center mt-4">
            No images available for {eventName}.
          </p>
        )}
      </div>

      <Modal
        show={showModal}
        onHide={closeModal}
        centered
        dialogClassName="gallery-modal"
      >
        <Modal.Body className="text-center p-0">
          {modalImage && (
            <img
              src={modalImage}
              alt="Modal Content"
              className="img-fluid"
              style={{ borderRadius: "4px" }}
            />
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}
