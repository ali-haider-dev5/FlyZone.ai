import React, { useEffect } from "react";
import { Link, useLocation, useNavigate, Outlet } from "react-router-dom";
import {
  BlogMainPostsWrapper,
  BlogSidePostsWrapper,
  CategoryWrapper,
  MainImageWrapper,
  HeadlineWrapper,
  ParagraphWrapper,
  ProfileWrapper,
  BlogPostSideCardWrapper,
  SideImageWrapper,
  GridWrapper,
  StyledLink,
} from "./style";
import Avatar from "react-avatar";
import { useDispatch, useSelector } from "react-redux";
import { useGetAllBlogMutation } from "../../features/blog/api";
import { setBlogs, selectBlogs } from "../../features/blog/blogPostSlice";
import NoBlogSvg from '../../assets/images/no-blog.svg';

export const BlogSideCard = ({
  category,
  image,
  headline,
  paragraph,
  profileImg,
  profileName,
  date,
  bgColor,
  title,
  descriptionHtml,
  onClick,
}) => (
  <div class="w-100 cursor-pointer" onClick={onClick}>
    <BlogPostSideCardWrapper>
      <CategoryWrapper bg={bgColor}>{category}</CategoryWrapper>
      <SideImageWrapper>
        <img src={image} alt="Blog Post" />
      </SideImageWrapper>
      <div>
        <HeadlineWrapper>
          <StyledLink
            to={`/blogs/${title?.toLowerCase().replace(/\s+/g, "-")}`}
            bg={bgColor}
          >
            {headline}
          </StyledLink>
        </HeadlineWrapper>
        <ParagraphWrapper
          dangerouslySetInnerHTML={{
            __html: descriptionHtml,
          }}
        />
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

function BlogPosts() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const blogs = useSelector(selectBlogs);
  const [getAllBlog, { data, isLoading, isError }] = useGetAllBlogMutation();
 const Loader = () => (
    <div className="loader-container">
      <span className="loader"></span>
    </div>
  );
  useEffect(() => {
    getAllBlog();
  }, [getAllBlog]);

  useEffect(() => {
    if (data?.blogPosts?.length) {
      dispatch(setBlogs(data.blogPosts));
    }
  }, [data, dispatch]);

  if (isLoading) return <p><Loader /></p>;
  if (isError || !blogs?.length) return <h3 div className="no-blog-box text-center"><img src={NoBlogSvg} /></h3>;

  const blogPosts = [...blogs].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const firstPost = blogPosts[0];
  const sidePosts = blogPosts.slice(1, 3);
  const remainingPosts = blogPosts.slice(3);

  return (
    <>
    
    <div className="container-xxl mb-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-content-center gap-2">
        {firstPost && (
          <BlogMainPostsWrapper
            onClick={() => navigate(`/blogs/${firstPost?.id}`)}
          >
            <CategoryWrapper>{firstPost?.category}</CategoryWrapper>
            <MainImageWrapper>
              <img src={firstPost?.titlePhotoUrl} alt="Blog Post" />
            </MainImageWrapper>
            <div>
              <HeadlineWrapper>{firstPost?.heading}</HeadlineWrapper>
              <ParagraphWrapper
                lineClamp={3}
                dangerouslySetInnerHTML={{
                  __html: firstPost?.descriptionHtml,
                }}
              />
            </div>
            <ProfileWrapper>
              <Avatar
                size="30"
                name={firstPost.user.name}
                src={firstPost.user.imageUrl}
                round={true}
              />
              <div className="d-flex flex-column justify-content-center px-2">
                <div className="profile-name">{firstPost.user.name}</div>
                <div className="date">
                  {new Date(firstPost.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
              </div>
            </ProfileWrapper>
          </BlogMainPostsWrapper>
        )}

        <BlogSidePostsWrapper>
          {sidePosts.map((post, index) => (
            <BlogSideCard
              key={post.id || index}
              category={post.category}
              image={post?.titlePhotoUrl}
              headline={post.heading}
              descriptionHtml={post.descriptionHtml}
              profileImg={post.user.imageUrl}
              profileName={post.user.name}
              date={new Date(post.createdAt).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
              bgColor={index % 2 === 0 ? "#5823FF" : "#FF6A00"}
              title={post.title}
              onClick={() => navigate(`/blogs/${post.id}`)}
            />
          ))}
        </BlogSidePostsWrapper>
      </div>

      <GridWrapper>
        <div className="row mt-2">
          {remainingPosts.map((post, index) => {
            let bgColor = "#FF6A00";
            if ((index + 1) % 3 === 2) bgColor = "#5823FF";
            if ((index + 1) % 3 === 0) bgColor = "#00B7FE";

            return (
              <div class="col-md-4">
                <BlogSideCard
                  key={post.id || index}
                  category={post.category}
                  image={post.titlePhotoUrl}
                  headline={post.heading}
                  descriptionHtml={post.descriptionHtml}
                  profileImg={post.user.imageUrl}
                  profileName={post.user.name}
                  onClick={() => navigate(`/blogs/${post.id}`)}
                  date={new Date(post.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                  bgColor={bgColor}
                  title={post.title}
                />
              </div>
            );
          })}
        </div>
      </GridWrapper>
    </div>
    </>
  );
}

export default BlogPosts;
