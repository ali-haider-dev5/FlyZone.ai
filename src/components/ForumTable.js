import React from "react";
import "../assets/css/forumTable.css";
import ForumImg from "../assets/images/forum-img.png";
import { Link } from "react-router-dom";
export default function ForumTable({ title }) {
    const randomData = {
        Podcast: [
            {
                id: 1,
                forumName: 'Podcasts',
                forumDes: "Share your Boat Show and family friendly boating photos here...",
                postTitle: 'New update for the Simrad NSX',
                postBy: '02-12-2025 03:07 PM',
                image: ForumImg,
                threads: '57,266',
                posts: '910'
            },
            {
                id: 2,
                forumName: 'Podcasts',
                forumDes: "Share your Boat Show and family friendly boating photos here...",
                postTitle: 'New update for the Simrad NSX',
                postBy: '02-12-2025 03:07 PM',
                image: ForumImg,
                threads: '57,266',
                posts: '910'
            },
            {
                id: 3,
                forumName: 'Podcasts',
                forumDes: "Share your Boat Show and family friendly boating photos here...",
                postTitle: 'New update for the Simrad NSX',
                postBy: '02-12-2025 03:07 PM',
                image: ForumImg,
                threads: '57,266',
                posts: '910'
            },
            {
                id: 4,
                forumName: 'Podcasts',
                forumDes: "Share your Boat Show and family friendly boating photos here...",
                postTitle: 'New update for the Simrad NSX',
                postBy: '02-12-2025 03:07 PM',
                image: ForumImg,
                threads: '57,266',
                posts: '910'
            },
            {
                id: 5,
                forumName: 'Podcasts',
                forumDes: "Share your Boat Show and family friendly boating photos here...",
                postTitle: 'New update for the Simrad NSX',
                postBy: '02-12-2025 03:07 PM',
                image: ForumImg,
                threads: '57,266',
                posts: '910'
            },
        ],
    }
<<<<<<< HEAD
    const formData = randomData[title] || []
    return (
        <div className="container forum-container mt-4">
            <h1>{title} <span>Forums</span></h1>
=======
    setLoading(false);
  };
  // useEffect(() => {
  //   GetTypesData();
  // }, []);

  // Fetch Subcategory Count for Each Category
  const fetchSubCategoryLength = async (categoryId) => {
    try {
      const response = await GetCategory(categoryId);
      const subCategoryLength =
        response?.data?.data?.sub_categories?.length || 0;
      setSubCategoryCounts((prev) => ({
        ...prev,
        [categoryId]: subCategoryLength,
      }));
    } catch (error) {
      console.log(error);
    }
  };

  // When Types are Fetched, Fetch Subcategory Counts
  useEffect(() => {
    if (types.length > 0) {
      types.forEach((type) => {
        type.category.forEach((forum) => {
          fetchSubCategoryLength(forum.id);
        });
      });
    }
  }, [types]);

  return (
    <div className="container forum-container mt-4">
      {loading && (
        <div className="d-flex justify-content-center align-items-center mt-4 p-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      )}

      {!loading && types?.length === 0 && (
        <p className="text-center mt-4">No Forum Types found</p>
      )}

      {!loading &&
        types?.map((type) => (
          <div key={type.id}>
            <h2 className="text-center mb-5">
              {type.name} <span>Forums</span>
            </h2>

>>>>>>> 2ff50bc ( Node js flyzone migration completed)
            <div className="main-forum-table">
                {/* Table Header */}
                <div className="forum-table-head">
                    <div className="head"><p>Forum</p></div>
                    <div className="head"><p>Last Post</p></div>
                    <div className="head"><p>Threads</p></div>
                    <div className="head"><p>Posts</p></div>
                </div>

                {/* Table Body - Dynamically Rendered */}
                {formData?.map((forum, index) => (
                    <Link to={`/forum/detail`} key={index} className="text-decoration-none text-black">
                        <div  className={`forum-table-body ${index === formData.length - 1 ? 'last-item' : ''}`}>
                            <div className="forum-column-1">
                                <h2>{forum.forumName}</h2>
                                <p>{forum.forumDes}</p>
                            </div>
                            <div className="forum-column-2">
                                <h2>{forum.postTitle}</h2>
                                <div className="forum-column-img">
                                    <p>By</p>
                                    <div className="forum-img">
                                        <img src={forum.image} alt="forum-image" width={20} />
                                    </div>
                                    <p>{forum.postBy}</p>
                                </div>
                            </div>
                            <h2>{forum.threads}</h2>
                            <h2>{forum.posts}</h2>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
