import React from "react";
import { FaRegEdit } from "react-icons/fa";
import {
  CategoryWrapper,
  HeadlineWrapper,
  ParagraphWrapper,
  ProfileWrapper,
  BlogPostSideCardWrapper,
  SideImageWrapper,
  StyledLink,
  DeleteIcon,
  EditIcon
} from "../../BlogPosts/style";
import { CiTrash } from "react-icons/ci";
import Avatar from "react-avatar";

export const BlogCards = ({
  category,
  image,
  headline,
  descriptionHtml,
  paragraph,
  profileImg,
  profileName,
  date,
  bgColor,
  title,
  onClick,
  deleteBlog,
  editBlog
}) => (
  <div className="col-12 col-sm-6 col-md-4 mb-2">
    <BlogPostSideCardWrapper onClick={onClick}>
      <div className="d-flex gap-2 justify-content-between align-items-center">
      <CategoryWrapper  bg={bgColor}>{category}</CategoryWrapper>
      <div className="d-flex gap-2">
      <EditIcon onClick={editBlog}><FaRegEdit /></EditIcon>
      <DeleteIcon onClick={deleteBlog}><CiTrash /></DeleteIcon>
      </div>
      </div>
      <SideImageWrapper onClick={editBlog}>
        <img src={image} alt="Blog Post" />
      </SideImageWrapper>
      <div>
        <HeadlineWrapper onClick={editBlog}>
          <StyledLink
            // to={`/admin-dashboard/blogs/1`}
            bg={bgColor}
          >
            {headline}
          </StyledLink>
        </HeadlineWrapper>
       <ParagraphWrapper onClick={editBlog} dangerouslySetInnerHTML={{ __html: descriptionHtml }} />

      </div>
      <ProfileWrapper>
        <Avatar size="30" name={profileName} src={profileImg} round={true} />
        <div className="d-flex flex-column justify-content-center px-2">
          <div className="profile-name">{profileName}</div>
          <div className="date">{date}</div>
        </div>
      </ProfileWrapper>
    </BlogPostSideCardWrapper>
  </div>
);
