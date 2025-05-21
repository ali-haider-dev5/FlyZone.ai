import React from "react";
import {
  CategoryWrapper,
  HeadlineWrapper,
  ParagraphWrapper,
  ProfileWrapper,
  BlogPostSideCardWrapper,
  SideImageWrapper,
  StyledLink,
} from "../../BlogPosts/style";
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
}) => (
  <div className="col-12 col-sm-6 col-md-4 mb-2">
    <BlogPostSideCardWrapper>
      <CategoryWrapper bg={bgColor}>{category}</CategoryWrapper>
      <SideImageWrapper>
        <img src={image} alt="Blog Post" />
      </SideImageWrapper>
      <div>
        <HeadlineWrapper>
          <StyledLink
            // to={`/admin-dashboard/blogs/1`}
            bg={bgColor}
          >
            {headline}
          </StyledLink>
        </HeadlineWrapper>
       <ParagraphWrapper dangerouslySetInnerHTML={{ __html: descriptionHtml }} />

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
