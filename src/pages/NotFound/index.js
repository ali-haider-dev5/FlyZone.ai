import { Helmet } from "react-helmet";
export default function NotFound() {
    return (
      <>
           <Helmet>
            <title> 404 - Page Not Found | FlyZone</title>
            <meta
              name="description"
              content="FlyZone powers sports and businesses with tailored IT, AI, and data solutions—enhancing operations, engagement, security, and long-term competitive growth."
            />
            <link rel="canonical" href="https://flyzone.ai/marketing" />
            <meta name="keywords" content="AI, IT Solutions, Sports, Entertainment, Engagement, Operations, Security, Fan Experience" />
            <meta property="og:url" content="https://flyzone.ai/about-us" />
            <meta property="og:type" content="website" />
          </Helmet>
      <div className="container d-flex flex-column align-items-center justify-content-center vh-100 text-center">
        <h1 className="display-1 text-danger">404</h1>
        <h2 className="mb-4">Page Not Found</h2>
        <p className="text-muted">The page you are looking for does not exist.</p>
        <a href="/" className="btn btn-primary mt-3">Go Home</a>
      </div>
      </>
    );
  }
  