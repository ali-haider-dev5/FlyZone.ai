import {
  BlogDetailMainPostsWrapper,
  HeadlineWrapper,
  WrittenWrapper,
  ParagraphWrapper,
  ReadMoreWrapper,
  BlogMainPostsWrapper,
  BlogSidePostsWrapper,
} from "./style";
import BlogImg from "../../../assets/images/blog-post-1.png";
import {
  CategoryWrapper,
  MainImageWrapper,
  ProfileWrapper,
  BlogPostSideCardWrapper,
  SideImageWrapper,
  GridWrapper,
} from "../style";
import Avatar from "react-avatar";
import ProfileImg from "../../../assets/images/GalleryImage1.jpeg";
import { blogCards } from "../index";
import { BlogSideCard } from "../index";

const BlogDetailPage = () => {
  return (
    <div className="service-page-section mb-5">
      <div className="container-fluid py-5 service-page">
        <div className="container text-center  mt-5">
          <h1 className="fw-light leaderboard-h1 text-center mb-4">
            Tune Into <span className="fw-bold">Our Blogs</span>
          </h1>
          <p className="mt-4 va-text"></p>
          Every great performance starts with the right foundation. At Flyzone,
          we provide the technology that powers excellence in sports and
          entertainment. With a clear understanding of the industry’s fast-paced
          nature, we design IT solutions that simplify operation.
        </div>
      </div>
      <div className="container-xxl">
        <BlogDetailMainPostsWrapper>
          <img src={BlogImg} alt="Blog"></img>
        </BlogDetailMainPostsWrapper>
        <HeadlineWrapper>
          Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open and
          Championship, an exciting series set to bring together top anglers for
          a competitive and engaging experience.
        </HeadlineWrapper>
        <div className="d-flex flex-column flex-sm-row justify-content-between align-content-center py-2">
          <WrittenWrapper>Written By: Ali Hamza</WrittenWrapper>
          <WrittenWrapper>Dated: 12 March 2025</WrittenWrapper>
        </div>
        <ParagraphWrapper>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
          <br />
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
          dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
          proident, sunt in culpa qui officia deserunt mollit anim id est
          laborum.
        </ParagraphWrapper>
        <ReadMoreWrapper>Read More</ReadMoreWrapper>
        <div className="d-flex flex-column">
          <h1 className=" leaderboard-h1 text-center text-md-start my-4">
            Our Recent <span className="fw-bold"> Blogs</span>
          </h1>
          <div className="container-xxl mb-5">
            <div className="d-flex flex-column flex-md-row justify-content-between align-content-center gap-2">
              <BlogMainPostsWrapper>
                <CategoryWrapper>category</CategoryWrapper>
                <MainImageWrapper>
                  <img src={BlogImg} alt="Blog Post" className=""></img>
                </MainImageWrapper>
                <div>
                  <HeadlineWrapper>
                    Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open..
                  </HeadlineWrapper>
                  <ParagraphWrapper>
                    Sed ut perspiciatis unde omnis iste natus error sit
                    voluptatem accusantium doloremque laudantium, totam rem
                    aperiam, eaque ipsa quae ab illo inventore veritatis et
                    quasi architecto beatae vitae dicta sunt explicabo.
                  </ParagraphWrapper>
                </div>
                <ProfileWrapper>
                  <Avatar
                    size="30"
                    name={"Hafsa"}
                    src={ProfileImg}
                    round={true}
                  />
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
                    <img src={BlogImg} alt="Blog Post" className=""></img>
                  </SideImageWrapper>
                  <div>
                    <HeadlineWrapper>
                      Fly Zone Fishing presents the Blue Marlin Cove Wahoo
                      Open..
                    </HeadlineWrapper>
                  </div>
                </BlogPostSideCardWrapper>
                <BlogPostSideCardWrapper>
                  <CategoryWrapper bg="#5823FF">category</CategoryWrapper>
                  <SideImageWrapper>
                    <img src={BlogImg} alt="Blog Post" className=""></img>
                  </SideImageWrapper>
                  <div>
                    <HeadlineWrapper>
                      Fly Zone Fishing presents the Blue Marlin Cove Wahoo
                      Open..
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
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
