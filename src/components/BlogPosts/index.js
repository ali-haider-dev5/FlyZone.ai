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
import BlogPostImg from "../../assets/images/blog-post-1.png";
import ProfileImg from "../../assets/images/GalleryImage1.jpeg";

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
            to={`/blogs/${title.toLowerCase().replace(/\s+/g, "-")}`}
            bg={bgColor}
          >
            {headline}
          </StyledLink>
        </HeadlineWrapper>
        <ParagraphWrapper>{paragraph}</ParagraphWrapper>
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

export const blogCards = [
  {
    category: "category",
    image: BlogPostImg,
    headline: "Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open..",
    paragraph:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptate accusantium doloremque laudantium, totam rem aperiam, eaque ip quae ab illo inventore veritatis et quasi architecto beatae vita dicta sunt explicabo.",
    profileImg: ProfileImg,
    profileName: "Hafsa",
    date: "15 Nov 2025",
    title: "Blog 1",
  },
];

function BlogPosts() {
  return (
    <div className="container-xxl mb-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-content-center gap-2">
        <BlogMainPostsWrapper>
          <CategoryWrapper>category</CategoryWrapper>
          <MainImageWrapper>
            <img src={BlogPostImg} alt="Blog Post" className=""></img>
          </MainImageWrapper>
          <div>
            <HeadlineWrapper>
              Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open..
            </HeadlineWrapper>
            <ParagraphWrapper>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
              quae ab illo inventore veritatis et quasi architecto beatae vitae
              dicta sunt explicabo.
            </ParagraphWrapper>
          </div>
          <ProfileWrapper>
            <Avatar size="30" name={"Hafsa"} src={ProfileImg} round={true} />
            <div className="d-flex flex-column justify-content-center px-2">
              <div className="profile-name">Hafsa</div>
              <div className="date">15 Nov 2025</div>
            </div>
          </ProfileWrapper>
        </BlogMainPostsWrapper>

        <BlogSidePostsWrapper>
          <BlogPostSideCardWrapper>
            <CategoryWrapper bg="#5823FF">category</CategoryWrapper>
            <SideImageWrapper>
              <img src={BlogPostImg} alt="Blog Post" className=""></img>
            </SideImageWrapper>
            <div>
              <HeadlineWrapper>
                Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open..
              </HeadlineWrapper>
            </div>
          </BlogPostSideCardWrapper>
          <BlogPostSideCardWrapper>
            <CategoryWrapper bg="#5823FF">category</CategoryWrapper>
            <SideImageWrapper>
              <img src={BlogPostImg} alt="Blog Post" className=""></img>
            </SideImageWrapper>
            <div>
              <HeadlineWrapper>
                Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open..
              </HeadlineWrapper>
            </div>
          </BlogPostSideCardWrapper>
        </BlogSidePostsWrapper>
      </div>
      <GridWrapper>
        <div className="row mt-2">
          {Array(6)
            .fill()
            .map((_, index) => {
              let bgColor = "#FF6A00";
              if ((index + 1) % 3 === 2) bgColor = "#5823FF";
              if ((index + 1) % 3 === 0) bgColor = "#00B7FE";

              return (
                <BlogSideCard
                  key={index}
                  category={blogCards[0].category}
                  image={blogCards[0].image}
                  headline={blogCards[0].headline}
                  paragraph={blogCards[0].paragraph}
                  profileImg={blogCards[0].profileImg}
                  profileName={blogCards[0].profileName}
                  date={blogCards[0].date}
                  bgColor={bgColor}
                  title={blogCards[0].title}
                />
              );
            })}
        </div>
      </GridWrapper>
    </div>
  );
}

export default BlogPosts;
