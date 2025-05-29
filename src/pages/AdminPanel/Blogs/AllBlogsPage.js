import React, { useState } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import BlogList from "../../../components/blogs/BlogList";
import TournamentsWrapper from "../Tournaments/style";
import Button from "../../../components/Button";
import { FiPlus } from "react-icons/fi";

const AllBlogsPage = () => {
    const navigate = useNavigate();
  return (
    <TournamentsWrapper>
      <div className="d-flex justify-content-between mb-2">
        <h3>Blogs</h3>
        <Button startIcon={<FiPlus />} text="Add a Blog" onClick={()=>navigate('/admin-dashboard/blogs/create')} />
      </div>
      <span className="caption">Here you can see Blogs.</span>
      <BlogList />
    </TournamentsWrapper>
  );
};
export default AllBlogsPage;
