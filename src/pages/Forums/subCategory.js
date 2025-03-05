
import MiniNavbar from "../../components/MiniNavbar";
import MainNavbar from "../../components/MainNavbar";
import Footer from "../../components/Footer";
import React, { useEffect, useState } from "react";
import "../../assets/css/forumTable.css";
import ForumImg from "../../assets/images/forum-img.png";
import { useGetByIdCategoryMutation } from "../../features/forum/api";
import { getTokenFromLocalStorage } from "../../utils/helpers";
import { useNavigate } from "react-router-dom";
import { Link, useParams } from "react-router-dom";

export default function SubCategoryTable() {
    const [GetCategoryById, { isLoading }] = useGetByIdCategoryMutation();
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate()
    const { id } = useParams();
    // Fetch categories
    const GetCategoryData = async () => {
        try {
            const response = await GetCategoryById(id);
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
        <>
            <MiniNavbar />
            <MainNavbar />
            <div className="container forum-container mt-4">
                {/* Render categories */}
                <div className="mt-4">
                    <h2 className="text-center">{categories.name} <span>Forums</span></h2>
                    <div className="main-forum-table">
                        <div className="forum-table-head">
                            <div className="head"><p>Forum</p></div>
                            <div className="head"><p>Last Post</p></div>
                            <div className="head"><p>Threads</p></div>
                            <div className="head"><p>Posts</p></div>
                        </div>

                        {isLoading ? (
                            <div className="d-flex justify-content-center align-items-center mt-4">
                                <div className="spinner-border text-primary" role="status"></div>
                            </div>
                        ) : categories?.sub_categories?.length === 0 ? (
                            <p className="text-center mt-4">No subcategories available</p>
                        ) : (
                            categories?.sub_categories?.map((forum, index) => (
                                // <Link to={`/forum/detail/${forum.id}`} key={forum.id} className="text-decoration-none text-black">
                                    <div className={`forum-table-body ${index === categories?.sub_categories?.length - 1 ? 'last-item' : ''}`}>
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
                                // </Link>
                            ))
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
