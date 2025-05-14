import { Helmet } from "react-helmet";
import BlogPosts from "../../components/BlogPosts";

const BlogPage = () => {
  return (
    <>
      <Helmet>
        <title> Solutions | Flyzone</title>
        <meta
          name="description"
          content=" Register your team for upcoming events with FlyZone. View registered teams, manage entries, and stay updated on tournament schedules, formats, rules, and details."
        />
        <link rel="canonical" href="https://flyzone.ai/marketing" />
        <meta
          name="keywords"
          content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience"
        />
        <meta property="og:url" content="https://flyzone.ai/managed-it" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="service-page-section">
        <div className="container-fluid py-5 service-page">
          <div className="container text-center  mt-5">
            <h1 className="fw-light leaderboard-h1 text-center mb-4">
              Tune Into <span className="fw-bold">Our Blogs</span>
            </h1>
            <p className="mt-4 va-text"></p>
            Every great performance starts with the right foundation. At
            Flyzone, we provide the technology that powers excellence in sports
            and entertainment. With a clear understanding of the industry’s
            fast-paced nature, we design IT solutions that simplify operation.
          </div>
        </div>
        <BlogPosts />
      </div>
    </>
  );
};

export default BlogPage;
