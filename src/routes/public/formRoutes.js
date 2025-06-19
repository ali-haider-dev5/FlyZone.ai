import React, { lazy } from "react";
import { Route } from "react-router-dom";

// Lazy load components
const Forum = lazy(() => import("../../pages/Forums"));
const ForumDetail = lazy(() => import("../../pages/Forums/forums.js"));
const Category = lazy(() => import("../../pages/Forums/category"));
const SubCategoryTable = lazy(() => import("../../pages/Forums/subCategory"));
// const ThreadDetail = lazy(() => import("../../pages/Forums/ThreadDetail"));

const ForumRoutes = () => (
  <>
    <Route path="/forums" element={<ForumDetail />} />
    <Route path="/forum/detail/:id" element={<ForumDetail />} />
    <Route path="/forum/category/:id" element={<Category />} />
    <Route path="/forum/type/:id" element={<SubCategoryTable />} />
  </>
);

export default ForumRoutes;
