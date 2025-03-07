import React, { useEffect, useState } from "react";
import "../assets/css/forumTable.css";
import ForumImg from "../assets/images/forum-img.png";
import { useGetTypesMutation } from "../features/forum/api";
import { Link } from "react-router-dom";

export default function ForumTable() {
    const [GetTypes, { isLoading }] = useGetTypesMutation();
    const [types, setTypes] = useState([]);

    const GetTypesData = async () => {
        try {
            const response = await GetTypes();
            setTypes(response?.data?.data || []);
        } catch (error) {
            console.log(error);
        }
    };
    useEffect(() => {
        GetTypesData()
    }, [])

    return (
        <div className="container layout-space forum-container ">

            {/* Loader while fetching data */}
            {isLoading && (
                <div className="d-flex justify-content-center align-items-center mt-4 p-5">
                    <div className="spinner-border text-primary" role="status"></div>
                </div>
            )}

            {/* If no categories found */}
            {!isLoading && types?.length === 0 && (
                <p className="text-center mt-4">No Forum Types found</p>
            )}

            {/* Render categories */}
            {!isLoading &&
                types?.map((type) => (
                    <div key={type.id} className="mt-4">
                        <h2 className="text-center">{type.name} <span>Forums</span></h2>

                        <div className="main-forum-table">
                            <div className="forum-table-head">
                                <div className="head"><p>Forum</p></div>
                                <div className="head"><p>Last Post</p></div>
                                <div className="head"><p>Threads</p></div>
                                <div className="head"><p>Posts</p></div>
                            </div>

                            {type?.category?.length === 0 ? (
                                <p className="text-center mt-4">No subcategories available</p>
                            ) : (
                                type?.category?.slice(0, 5).map((forum, index) => (
                                    <Link to={`/forum/category/${forum?.id}`} key={forum.id} className="text-decoration-none text-black">

                                        <div className={`forum-table-body ${index === type?.category?.length - 1 ? 'last-item' : ''}`}>
                                            <div className="forum-column-1">
                                                <h2>{forum.name}</h2>
                                                <p>{forum.description?.length > 70 ? forum.description.slice(0, 70) + "..." : forum.description}</p>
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
                                    </Link>

                                ))
                            )}
                        </div>
                    </div>
                ))}
        </div>
    );
}
