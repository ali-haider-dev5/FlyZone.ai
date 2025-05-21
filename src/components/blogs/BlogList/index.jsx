import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GridWrapper } from "../../BlogPosts/style";
import BlogPostImg from "../../../assets/images/blog-post-1.png";
import ProfileImg from "../../../assets/images/GalleryImage1.jpeg";
import { BlogCards } from "../BlogCard";
import { useGetAllBlogMutation } from "../../../features/blog/api";
import { setBlogs, selectBlogs } from "../../../features/blog/blogPostSlice";

const BlogList = () => {
  const dispatch = useDispatch();
  const [getAllBlog, { data, isLoading, isError }] = useGetAllBlogMutation();
  const blogs = useSelector(selectBlogs);
 const Loader = () => (
    <div className="loader-container">
      <span className="loader"></span>
    </div>
  );
  // Call API on mount and store in Redux
  useEffect(() => {
    getAllBlog().then((res) => {
      if (res?.data?.blogPosts) {
        dispatch(setBlogs(res.data.blogPosts));
      }
    });
  }, [getAllBlog, dispatch]);

  if (isLoading) return <p><Loader /></p>;
  if (isError) return <p>Failed to load blogs.</p>;
  if (!blogs?.length) return <p>No blogs found.</p>;

  return (
    <GridWrapper>
      <div className="row mt-2">
        {blogs.map((blog, index) => {
          let bgColor = "#FF6A00";
          if ((index + 1) % 3 === 2) bgColor = "#5823FF";
          if ((index + 1) % 3 === 0) bgColor = "#00B7FE";

          return (
            <BlogCards
              key={blog.id || index}
              category={blog.category || "Uncategorized"}
              image={blog.titlePhotoUrl || BlogPostImg}
              headline={blog.heading || "Untitled"}
              descriptionHtml={blog.descriptionHtml}
              paragraph={blog.shortDescription || ""}
              profileImg={blog.user?.imageUrl || ProfileImg}
              profileName={blog.user?.name || "Anonymous"}
              date={new Date(blog.createdAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
              bgColor={bgColor}
              title={blog.title || ""}
            />
          );
        })}
      </div>
    </GridWrapper>
  );
};

export default BlogList;
