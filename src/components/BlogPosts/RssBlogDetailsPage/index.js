import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  BlogDetailMainPostsWrapper,
  HeadlineWrapper,
  ParagraphWrapper,
  BlogSidePostsWrapper,
  SideHeadlineWrapper,
  ParagraphImgWrapper,
} from "./style";
import { BlogWrapper } from "../../../pages/Home/style";
import BlogImg from "../../../assets/images/blog-post-1.png";
import { GoArrowUpRight } from "react-icons/go";
import {
  useGetBlogDetailsMutation,
  useGetAllBlogMutation,
} from "../../../features/blog/api";
import { BlogPostSideCardWrapper, SideImageWrapper } from "../style";
import {
  useGetAllRSSMutation,
  useGetRSSByIdMutation,
  useGetRssBlogBySlugMutation
} from "../../../features/blog/api";

const Loader = () => (
  <div className="loader-container">
    <span className="loader"></span>
  </div>
);

const RssBlogDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [showAll, setShowAll] = useState(false);
  const [allRssBlogs, setAllRssBlogs] = useState([]);
  const [rssBlogDetail, setRssBlogDetail] = useState(null);

  const [getAllRSS, { isLoading: isAllRssLoading }] = useGetAllRSSMutation();
  const [getRssBlogBySlug, { isLoading: isSlugLoading }] = useGetRssBlogBySlugMutation();

  useEffect(() => {
    const fetchAllRss = async () => {
      try {
        const response = await getAllRSS().unwrap();
        setAllRssBlogs(response?.rssFields || []);
      } catch (error) {
        console.error("Error fetching all RSS blogs:", error);
      }
    };

    fetchAllRss();
  }, [getAllRSS]);

  useEffect(() => {
    const fetchBlogDetail = async () => {
      try {
        const response = await getRssBlogBySlug(id).unwrap();
        setRssBlogDetail(response?.rssField || null);
      } catch (error) {
        console.error("Error fetching blog detail:", error);
      }
    };

    if (id) fetchBlogDetail();
  }, [id, getRssBlogBySlug]);

  const filteredBlogs = allRssBlogs.filter(
    (blog) => String(blog.id) !== String(id)
  );
  if (isAllRssLoading || isSlugLoading || !rssBlogDetail) return <Loader />;

  return (
    <div className="service-page py-5">
      <BlogDetailMainPostsWrapper>
        <img src={rssBlogDetail.imageUrl || BlogImg} alt="Blog" />
      </BlogDetailMainPostsWrapper>

      <div className="container-xxl">
        <div className="row mt-3 ">
          <div className="col-md-8">
            <HeadlineWrapper>{rssBlogDetail.title}</HeadlineWrapper>
            <ParagraphWrapper
              lineClamp={3}
              dangerouslySetInnerHTML={{ __html: rssBlogDetail.content }}
            />
          </div>
          <div className="col-md-4">
            <BlogWrapper>
              <h4>Latest News</h4>
              {(showAll ? filteredBlogs : filteredBlogs.slice(0, 2))?.map(
                (blog, index) => (
                  <div
                    key={blog.id}
                    className="blog-item"
                    onClick={() => navigate(`/rss-blogs/${blog.id}`)}
                  >
                    <div className="d-flex gap-2 align-items-center mb-2">
                      <span className="dotted" />
                      <span className="blog-category">
                        {blog?.category || "Category Here"}
                      </span>
                    </div>
                    <div className="blog-title-arrow">
                      <h3 className="blog-title">{blog?.description}</h3>
                      <span>
                        {/* <HeroCardLink target="_blank" to={`/rss-blogs/${blog.id}`}> */}
                        <GoArrowUpRight />
                        {/* </HeroCardLink> */}
                      </span>
                    </div>
                    {blog.author && (
                      <p className="blog-author">{blog?.author}</p>
                    )}
                    <span className="blog-date">
                      Dated:{" "}
                      {new Date(blog?.updatedAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                )
              )}
            <div className="text-center">
              {filteredBlogs.length > 2 && (
                <button
                  className="btn btn-outline-primary see-all-btn"
                  onClick={() => setShowAll(!showAll)}
                >
                  {showAll ? "Show Less" : "View All"}
                </button>
              )}
              </div>
            </BlogWrapper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RssBlogDetailPage;
