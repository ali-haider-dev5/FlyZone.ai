import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useUpdateUserMutation } from "../../../features/user/api";
import { setUser } from "../../../features/user/userSlice";
import { ToastContainer, toast } from "react-toastify";
import { InputWrapper } from "../../../pages/AdminPanel/Tournaments/AddEvent/style";
import { FileUpload } from "../../../components/FileUpload/index";
import { useForm } from "react-hook-form";
import { FiPlus } from "react-icons/fi";
function BlogDetail({ isEdit }) {
  const token = useSelector((state) => state?.user?.token);
  const userProfile = useSelector((state) => state?.user?.user);
  const [isEditing, setIsEditing] = useState(false);
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();
  const [formValues, setFormValues] = useState({
    firstName: "",  
    lastName: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    phone: "",
    boatName: "",
  });
  useEffect(() => {
    if (userProfile) {
      setFormValues({
        firstName: userProfile.firstName || "",
        lastName: userProfile.lastName || "",
        email: userProfile.email || "",
        address: userProfile.address || "",
        city: userProfile.city || "",
        state: userProfile.state || "",
        zipCode: userProfile.zipCode || "",
        phoneNo: userProfile.phoneNo || "",
        boatName: userProfile.boatName || "",
      });
    }
  }, [userProfile]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await updateUser({
        data: formValues,
        token,
        userId: userProfile.id,
      });
      if (response.data.success) {
        const updatedUser = response?.data.user;
        toast.success("Profile updated successfully!");
        localStorage.setItem("user", JSON.stringify(updatedUser));
        dispatch(setUser({ user: updatedUser }));
      }
      setIsEditing(false);
    } catch (err) {
      console.error("Error updating profile:", err);
      setIsEditing(false);
    }
  };

  useEffect(() => {
    setIsEditing(isEdit);
  }, [isEdit]);
  const InputField = ({
    label,
    type = "text",
    placeholder,
    children,
    extraProps = {},
  }) => (
    <InputWrapper>
      <label>{label}</label>
      {children ? (
        <span className="d-flex gap-3 align-items-center">{children}</span>
      ) : (
        <input type={type} placeholder={placeholder} {...extraProps} />
      )}
    </InputWrapper>
  );
  const ScheduleSection = ({ title, children, notVisible }) => (
    <div className="event-box bg-white">
      <h5>{title}</h5>
      {children}
      {!notVisible && (
        <div className="action-box d-flex justify-content-between">
          <div className="cursor-pointer">
            <FiPlus /> Add Information
          </div>
          <div className="text-underline">Remove Section</div>
        </div>
      )}
    </div>
  );
  const [imageUrl, setImageUrl] = useState([]);
  const handleImageUpload = (uploaded) => {
    if (Array.isArray(uploaded)) {
      setImageUrl(uploaded);
    } else {
      setImageUrl([uploaded]);
    }
  };
  return (
    <>
      <form onSubmit={handleSubmit} className="border border-1 mt-4 bg-white rounded">
        <div className="row ">
          <div className="col-md-6">
            <div className="p-4 ">
              <div className="row">
                <div className="col-md-12">
                  <InputField
                    label="Category"
                    placeholder="Write Category"
                    extraProps={register("category")}
                  />
                </div>
                <div className="col-md-12">
                  <InputField
                    label="Heading"
                    placeholder="Heading"
                    extraProps={register("heading")}
                  />
                </div>
                <div className="col-12">
                  <InputField
                    label="Description"
                    placeholder="Write Description"
                    extraProps={register("description")}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6 p-4">
            <ScheduleSection title="Upload Photo" notVisible>
              <FileUpload isMulti={false} onImageUploaded={handleImageUpload} />
            </ScheduleSection>
          </div>
        </div>
      </form>
    </>
  );
}

export default BlogDetail;
