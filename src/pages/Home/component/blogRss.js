import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { BlogWrapper, HeroCardLink } from "../style";
import { GoArrowUpRight } from "react-icons/go";
import { useGetAllBlogMutation } from "../../../features/blog/api";
import { setBlogs, selectBlogs } from "../../../features/blog/blogPostSlice";
const LatestNewsAndBlogs = ({ rssList }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [getAllBlog, { data }] = useGetAllBlogMutation();
  useEffect(() => {
    getAllBlog();
  }, [getAllBlog]);
  useEffect(() => {
    if (data?.blogPosts?.length) {
      dispatch(setBlogs(data.blogPosts));
    }
  }, [data, dispatch]);
  const blogs = useSelector(selectBlogs);
  const blogPosts = [...blogs].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const firstPost = blogPosts[0];
  const sidePosts = blogPosts.slice(1, 3);
  return (
    <BlogWrapper>
      <div className="container">
        <h2 className="news-blogs-title">
          Latest <span className="color-change">News and Blogs</span>
        </h2>

        <div className="row">
          {/* Left Section: Blog List */}
          <div className="col-lg-6 col-md-6">
            {rssList?.map((blog) => (
              <div key={blog.id} className="blog-item">
                {/* <div className="d-flex gap-2 align-items-center mb-2">
                  <span className="dotted" />
                  <span className="blog-category">
                    {blog?.category || "Category Here"}
                  </span>
                </div> */}
                <div className="blog-title-arrow">
                  <h3 className="blog-title">{blog?.description}</h3>
                  <span>
                    <HeroCardLink
                      target="_blank"
                      to={`/rss-blogs/${blog.slug}`}
                    >
                      <GoArrowUpRight />
                    </HeroCardLink>
                  </span>
                </div>
                {blog.author && <p className="blog-author">{blog?.author}</p>}
                <span className="blog-date">
                  Dated:{" "}
                  {new Date(blog?.updatedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            ))}
          </div>

          <div className="col-md-6">
            <div className="row">
              <div className="col-md-12">
                <div
                  className="featured-card"
                  onClick={() => navigate(`/blogs/${firstPost.id}`)}
                >
                  <img
                    src={
                      firstPost?.titlePhotoUrl ||
                      "https://placehold.co/600x400/CCCCCC/FFFFFF?text=Placeholder"
                    }
                    alt="Featured"
                    className="featured-image"
                  />
                  <div className="featured-overlay">
                    <h1>{firstPost?.heading}</h1>
                  </div>
                </div>
              </div>
              {sidePosts.map((blog, index) => (
                <div
                  className="col-md-6"
                  key={index}
                  onClick={() => navigate(`/blogs/${blog.id}`)}
                >
                  <div className="featured-card">
                    <img
                      src={
                        blog?.titlePhotoUrl ||
                        "https://placehold.co/600x400/CCCCCC/FFFFFF?text=Placeholder"
                      }
                      alt="Featured"
                      className="featured-small-image"
                    />
                  </div>
                  <p className="blog-description">{blog?.heading}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </BlogWrapper>
  );
};

export default LatestNewsAndBlogs;
