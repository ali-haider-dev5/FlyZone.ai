import React, { useState } from "react";
import Button from "../../../components/Button";
import BlogDetail from "../../../components/blogs/BlogDetails";
import { AddEventWrapper } from "../Tournaments/AddEvent/style";
const BlogsViewPage = () => {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <>
      <div className="d-flex justify-content-between mb-2">
        <h3>Blog View</h3>
        <Button
          text={isEditing ? "Cancel Edit" : "Edit Blog"}
          onClick={() => setIsEditing((prev) => !prev)}
        />
      </div>
      <span className="caption">Here you can edit the blog.</span>
      <AddEventWrapper>
        <BlogDetail isEdit={isEditing} />
      </AddEventWrapper>
    </>
  );
};
export default BlogsViewPage;
