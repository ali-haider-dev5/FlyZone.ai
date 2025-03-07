import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import { BiPlus } from "react-icons/bi";
import {
    useGetByIdTypesMutation,
    useCreateThreadMutation,
} from "../../features/forum/api";
import Button from "../../components/Button";
import Modal from "../../components/Modal";
import Line from "../../assets/images/small-line.svg";
import "../../assets/css/forumTable.css";
import ForumImg from "../../assets/images/forum-img.png";

const schema = yup.object().shape({
    name: yup.string().required("Title is required"),
    description: yup.string().required("Description is required"),
});

export default function SubCategoryTable() {
    const { id } = useParams();
    const [addThread, setAddThread] = useState(false);
    const [categories, setCategories] = useState([]);
    const [createThread, { isLoading: isFetching }] = useCreateThreadMutation();
    const [GetCategoryById, { isLoading }] = useGetByIdTypesMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset, 
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: { name: "", description: "" },
    });

    const onSubmit = async (data) => {
        try {
            const response = await createThread({
                ...data,
                forum_sub_category_id: id,
            }).unwrap();
            if (response?.success) {
                toast.success(response?.message);
                reset();
                GetCategoryData();
                setAddThread(false);
            } else {
                toast.error(response?.message);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const GetCategoryData = async () => {
        try {
            const response = await GetCategoryById(id);
            setCategories(response?.data?.data || []);
        } catch (error) {
            console.error("Fetch Error:", error);
        }
    };
    useEffect(() => {
        GetCategoryData();
    }, [id, GetCategoryById]);
    return (
        <div className="container layout-space for-height ">
            <div className="my-4 d-flex justify-content-end gap-4">
                <Button
                    startIcon={<BiPlus />}
                    onClick={() => setAddThread(true)}
                    text="Add Thread"
                />
            </div>
            <div className="forum-container ">
                {isLoading ? (
                    <div className="d-flex justify-content-center align-items-center mt-4">
                        <div className="spinner-border text-primary" role="status"></div>
                    </div>
                ) : (
                    <>
                        <h2 className="text-center mb-5">
                            {categories?.name} <span>Forums</span>
                        </h2>
                        <div className="main-forum-table ">
                            <div className="forum-table-head">
                                <div className="head">
                                    <p>Threads</p>
                                </div>
                                <div className="head">
                                    <p>Last Post</p>
                                </div>
                                <div className="head">
                                    <p>Comments</p>
                                </div>
                            </div>

                            {/* Check if there are threads */}
                            {categories?.threads?.length === 0 ? (
                                <p className="text-center mt-4">No subcategories available</p>
                            ) : (
                                categories?.threads?.map((forum, index) => (
                                    <Link
                                        to={`/forum/detail/${forum.id}`}
                                        key={forum.id}
                                        className="text-decoration-none text-black"
                                    >
                                        <div
                                            className={`forum-table-body ${index === categories?.threads?.length - 1
                                                    ? "last-item"
                                                    : ""
                                                }`}
                                        >
                                            <div className="forum-column-1">
                                                <h2>{forum.name}</h2>
                                                <p>
                                                    {forum.description.length > 70
                                                        ? forum.description.slice(0, 70) + "..."
                                                        : forum.description}
                                                </p>
                                            </div>
                                            <div className="forum-column-2">
                                                <h2>New update for the Simrad NSX</h2>
                                                <div className="forum-column-img">
                                                    <p>By</p>
                                                    <div className="forum-img">
                                                        <img src={ForumImg} alt="forum-image" width={20} />
                                                    </div>
                                                    <p>02-12-2025 03:07 PM</p>
                                                </div>
                                            </div>
                                            <h2>57,266</h2>
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>
                    </>
                )}
            </div>

            {addThread && (
                <Modal show={addThread} handleClose={() => setAddThread(false)}>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="text-center">
                            <h1>Add Thread</h1>
                            <img src={Line} alt="no-icon" />
                        </div>
                        <div className="modal-inner-content">
                            <div className="d-flex flex-column gap-3 ">
                                <label>Title</label>
                                <input
                                    type="text"
                                    placeholder="Title"
                                    className="w-100"
                                    {...register("name")}
                                />
                                {errors.title && (
                                    <p className="text-danger">{errors.title.message}</p>
                                )}
                                <label>Description</label>
                                <textarea
                                    label="Description"
                                    type="text"
                                    placeholder="Description"
                                    className="w-100"
                                    {...register("description")}
                                />
                                {errors.description && (
                                    <p className="text-danger">{errors.description.message}</p>
                                )}
                            </div>
                        </div>
                        <div className="d-flex gap-3 justify-content-center">
                            <Button
                                width="180px"
                                text="Close"
                                onClick={() => setAddThread(false)}
                            />
                            <Button
                                width="180px"
                                type="submit"
                                loading={isFetching}
                                text="Submit"
                            />
                        </div>
                    </form>
                </Modal>
            )}
            <ToastContainer />
        </div>
    );
}
