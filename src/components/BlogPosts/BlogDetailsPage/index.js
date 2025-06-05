import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";
import {
  BlogDetailMainPostsWrapper,
  HeadlineWrapper,
  ParagraphWrapper,
  BlogSidePostsWrapper,
  SideHeadlineWrapper,
  ParagraphImgWrapper,
} from "./style";
import BlogImg from "../../../assets/images/blog-post-1.png";
import {
  useGetBlogDetailsMutation,
  useGetAllBlogMutation,
} from "../../../features/blog/api";
import { BlogPostSideCardWrapper, SideImageWrapper } from "../style";

 const Loader = () => (
    <div className="loader-container">
      <span className="loader"></span>
    </div>
  );

const BlogDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [showAll, setShowAll] = useState(false);

  const [getBlogDetails, { data: blogDetailData, isLoading: isBlogLoading }] =
    useGetBlogDetailsMutation();
  const [getAllBlog, { data: allBlogsData, isLoading: isAllBlogsLoading }] =
    useGetAllBlogMutation();

  const blogs = allBlogsData?.blogPosts || [];

  useEffect(() => {
    if (id) getBlogDetails(id);
    getAllBlog();
  }, [id, getBlogDetails, getAllBlog]);

  const blogData = blogDetailData?.blog;

  if (isBlogLoading || isAllBlogsLoading) return <Loader />;

  return (
    <div className="service-page py-5">
      <BlogDetailMainPostsWrapper>
        <img src={blogData?.titlePhotoUrl || BlogImg} alt="Blog" />
      </BlogDetailMainPostsWrapper>
      <div className="container-xxl">
        <HeadlineWrapper>{blogData?.heading}</HeadlineWrapper>
        <div className="d-flex flex-column flex-md-row ">
          <ParagraphWrapper
            lineClamp={3}
            dangerouslySetInnerHTML={{ __html: blogData?.descriptionHtml }}
          />
          <BlogSidePostsWrapper>
            {(showAll ? blogs : blogs.slice(0, 3))?.map((blog, index) => (
              <BlogPostSideCardWrapper key={blog.id || index}  onClick={() => navigate(`/blogs/${blog.id}`)}>
                <SideImageWrapper>
                  <img src={blog?.titlePhotoUrl || BlogImg} alt="Blog Post" />
                </SideImageWrapper>
                <div>
                  <SideHeadlineWrapper>{blog.heading}</SideHeadlineWrapper>
                </div>
              </BlogPostSideCardWrapper>
            ))}
            {blogs?.length > 3 && (
              <button
                className="btn btn-outline-primary see-all-btn"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? "Show Less" : "View All"}
              </button>
            )}
          </BlogSidePostsWrapper>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
