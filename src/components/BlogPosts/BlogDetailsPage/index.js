import {
  BlogDetailMainPostsWrapper,
  HeadlineWrapper,
  ParagraphWrapper,
  BlogSidePostsWrapper,
  SideHeadlineWrapper,
  ParagraphImgWrapper,
} from "./style";
import BlogImg from "../../../assets/images/blog-post-1.png";
import { BlogPostSideCardWrapper, SideImageWrapper } from "../style";

const BlogDetailPage = () => {
  return (
    <div className="service-page py-5">
      <BlogDetailMainPostsWrapper>
        <img src={BlogImg} alt="Blog"></img>
      </BlogDetailMainPostsWrapper>
      <div className="container-xxl">
        <HeadlineWrapper>
          Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open and
          Championship, an exciting series set to bring together top anglers for
          a competitive and engaging experience.
        </HeadlineWrapper>
        <div className="d-flex flex-column flex-md-row ">
          <ParagraphWrapper>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
            <br />
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
            <br />
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
            <ParagraphImgWrapper>
              <img src={BlogImg} alt="Blog"></img>
            </ParagraphImgWrapper>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
            <br />
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
            <br />
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
            <br />
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
            <br />
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
            culpa qui officia deserunt mollit anim id est laborum.
          </ParagraphWrapper>
          <BlogSidePostsWrapper>
            <BlogPostSideCardWrapper>
              <SideImageWrapper>
                <img src={BlogImg} alt="Blog Post" className=""></img>
              </SideImageWrapper>
              <div>
                <SideHeadlineWrapper>
                  Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open..
                </SideHeadlineWrapper>
              </div>
            </BlogPostSideCardWrapper>
            <BlogPostSideCardWrapper>
              <SideImageWrapper>
                <img src={BlogImg} alt="Blog Post" className=""></img>
              </SideImageWrapper>
              <div>
                <SideHeadlineWrapper>
                  Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open..
                </SideHeadlineWrapper>
              </div>
            </BlogPostSideCardWrapper>
            <BlogPostSideCardWrapper>
              <SideImageWrapper>
                <img src={BlogImg} alt="Blog Post" className=""></img>
              </SideImageWrapper>
              <div>
                <SideHeadlineWrapper>
                  Fly Zone Fishing presents the Blue Marlin Cove Wahoo Open..
                </SideHeadlineWrapper>
              </div>
            </BlogPostSideCardWrapper>
            <button className="btn btn-outline-primary see-all-btn">
              View All
            </button>
          </BlogSidePostsWrapper>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
