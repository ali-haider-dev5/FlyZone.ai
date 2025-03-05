import React, { useEffect, useState } from "react";
import "../assets/css/forumTable.css";
import ForumImg from "../assets/images/forum-img.png";
import { useGetCategoryMutation } from "../features/forum/api";
import { getTokenFromLocalStorage } from "../utils/helpers";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function ForumTable() {
    const [GetCategory, { isLoading }] = useGetCategoryMutation();
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate()
    // Fetch categories
    const GetCategoryData = async () => {
        try {
            const response = await GetCategory();
            setCategories(response?.data?.data || []);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        pageInitialization();
    }, []);

    // For Logout 
    const pageInitialization = async () => {
        GetCategoryData();
        await checkIsUserLoggedIn();
    };

    const checkIsUserLoggedIn = async () => {
        const tokenValidation = await getTokenFromLocalStorage();
        if (!tokenValidation.token) {
            localStorage.clear();
            navigate("/login");
        }
    };

    return (
        <div className="container forum-container mt-4">

            {/* Loader while fetching data */}
            {isLoading && (
                <div className="d-flex justify-content-center align-items-center mt-4 p-5">
                    <div className="spinner-border text-primary" role="status"></div>
                </div>
            )}

            {/* If no categories found */}
            {!isLoading && categories.length === 0 && (
                <p className="text-center mt-4">No category found</p>
            )}

            {/* Render categories */}
            {!isLoading &&
                categories.map((category) => (
                    <div key={category.id} className="mt-4">
                        <h2 className="text-center">{category.name} <span>Forums</span></h2>

                        <div className="main-forum-table">
                            {/* Table Header */}
                            <div className="forum-table-head">
                                <div className="head"><p>Forum</p></div>
                                <div className="head"><p>Last Post</p></div>
                                <div className="head"><p>Threads</p></div>
                                <div className="head"><p>Posts</p></div>
                            </div>

                            {/* If no subcategories available */}
                            {category?.sub_categories.length === 0 ? (
                                <p className="text-center mt-4">No subcategories available</p>
                            ) : (
                                category?.sub_categories.slice(0, 5).map((forum, index) => (
                                    <div className={`forum-table-body ${index === category?.sub_categories.length - 1 ? 'last-item' : ''}`}>
                                        <div className="forum-column-1">
                                            <h2>{forum.name}</h2>
                                            <p>{forum.description.length > 70 ? forum.description.slice(0, 70) + "..." : forum.description}</p>
                                        </div>
                                        <div className="forum-column-2">
                                            <h2>New update for the Simrad NSX</h2>
                                            <div className="forum-column-img">
                                                <p>By</p>
                                                <div className="forum-img">
                                                    <img src={ForumImg} alt="forum-image" width={20} />
                                                </div>
                                                <p>02-12-2025 03:07 PM</p>
                                            </div>
                                        </div>
                                        <h2>57,266</h2>
                                        <h2>910</h2>
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="d-flex justify-content-end mt-2">
                            <Link to={`/forum/subcategory/${category?.id}`}>
                                <button className="btn btn-primary">Show More</button>
                            </Link>
                        </div>

                    </div>

                ))}
        </div>
    );
}
