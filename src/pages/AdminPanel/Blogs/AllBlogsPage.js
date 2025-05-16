import React, { useState } from "react";
import BlogList from "../../../components/blogs/BlogList";
import TournamentsWrapper from "../Tournaments/style";
import Button from "../../../components/Button";
import { FiPlus } from "react-icons/fi";
const AllBlogsPage = () => {
  return (
    <TournamentsWrapper>
      <div className="d-flex justify-content-between mb-2">
        <h3>Blogs</h3>
        <Button startIcon={<FiPlus />} text="Add a Blog" />
      </div>
      <span className="caption">Here you can see Blogs.</span>
      <BlogList />
    </TournamentsWrapper>
  );
};
export default AllBlogsPage;
