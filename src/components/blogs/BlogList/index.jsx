import React from "react";
import { GridWrapper } from "../../BlogPosts/style";
import BlogPostImg from "../../../assets/images/blog-post-1.png";
import ProfileImg from "../../../assets/images/GalleryImage1.jpeg";
import { BlogCards } from "../BlogCard/index";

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

const BlogList = () => {
  return (
    <>
      <GridWrapper>
        <div className="row mt-2">
          {Array(6)
            .fill()
            .map((_, index) => {
              let bgColor = "#FF6A00";
              if ((index + 1) % 3 === 2) bgColor = "#5823FF";
              if ((index + 1) % 3 === 0) bgColor = "#00B7FE";

              return (
                <BlogCards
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
    </>
  );
};

export default BlogList;
