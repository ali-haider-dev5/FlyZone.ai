import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
//react redux
import {
  useGetAllBlogMutation,
  useDeleteBlogMutation,
} from "../../../features/blog/api";
import { setBlogs, selectBlogs } from "../../../features/blog/blogPostSlice";
//component
import { BlogCards } from "../BlogCard";
import Modal from "../../../components/Modal/index.js";
//Images
import BlogPostImg from "../../../assets/images/blog-post-1.png";
import ProfileImg from "../../../assets/images/GalleryImage1.jpeg";
import NoBlogSvg from '../../../assets/images/no-blog.svg';
//style 
import { GridWrapper } from "../../BlogPosts/style";

const BlogList = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [getAllBlog, { data, isLoading, isError }] = useGetAllBlogMutation();
  const [deleteBlog] = useDeleteBlogMutation();
  const blogs = useSelector(selectBlogs);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const Loader = () => (
    <div className="loader-container">
      <span className="loader"></span>
    </div>
  );
  useEffect(() => {
    getAllBlog().then((res) => {
      if (res?.data?.blogPosts) {
        dispatch(setBlogs(res.data.blogPosts));
      }
    });
  }, [getAllBlog, dispatch]);

  if (isLoading)
    return (
      <p>
        <Loader />
      </p>
    );
  if (isError) return <p><img src={NoBlogSvg} alt="no-blog here" /></p>;
  if (!blogs?.length) return <p>No blogs found.</p>;

const handleConfirmDelete = async () => {
  try {
    await deleteBlog(selectedBlogId).unwrap();
    setShowDeleteModal(false);

    getAllBlog().then((res) => {
      if (res?.data?.blogPosts) {
        dispatch(setBlogs(res.data.blogPosts));
      }
    });
  } catch (error) {
    console.error("Failed to delete blog:", error);
  }
};

  return (
    <>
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
                image={blog?.titlePhotoUrl || BlogPostImg}
                headline={blog.heading || "Untitled"}
                // descriptionHtml={blog.descriptionHtml}
                paragraph={blog.shortDescription || ""}
                editBlog={() => navigate(`/admin-dashboard/blogs/${blog.id}`)}
                profileImg={blog.user?.imageUrl || ProfileImg}
                profileName={blog.user?.name || "Anonymous"}
                date={new Date(blog.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
                bgColor={bgColor}
                title={blog.title || ""}
                deleteBlog={() => {
                  setSelectedBlogId(blog.id);
                  setShowDeleteModal(true);
                }}
              />
            );
          })}
        </div>
      </GridWrapper>
      <Modal
        show={showDeleteModal}
        handleClose={() => setShowDeleteModal(false)}
        handleSave={handleConfirmDelete}
        header={true}
        footer={true}
        headerTitle="Confirm Deletion"
        saveText="Yes, Delete"
      >
        <p>
          Are you sure you want to delete this blog? This action cannot be
          undone.
        </p>
      </Modal>
    </>
  );
};

export default BlogList;
