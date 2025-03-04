import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { BiPlus, BiListPlus, BiSolidTrash } from "react-icons/bi";
import Select from "react-select"; // Import react-select
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import Modal from "../../../components/Modal";
import Line from "../../../assets/images/small-line.svg";
import FormWrapper from "./style";

const Index = () => {
  const [addCategory, setAddCategory] = useState(false);
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState("");

  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      title: "",
      description: "",
      event: null,
    },
  });

  const addItem = () => {
    if (newItem.trim() !== "") {
      const newCategory = { value: newItem.toLowerCase(), label: newItem };
      setItems([...items, newCategory]);
      setNewItem("");
    }
  };

  const removeItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

  const onSubmit = (data) => {
    const dataObject={
      "description":data.description,
      "event":data.event.value,
      "title":data.title,
    }

  };

  return (
    <>
      <div className="header-row">
        <h1>Forums Upload</h1>
      </div>
      <div className="my-4 d-flex justify-content-end">
        <Button startIcon={<BiPlus />} onClick={() => setAddCategory(true)} text="Add Category" />
      </div>
      <FormWrapper>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="row">
            <div className="col-lg-8">
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <Input {...field} label="Title" placeholder="Add Title here" />
                )}
              />
            </div>
            <div className="col-lg-4">
              <label className="mb-2">Select Event</label>
              <Controller
                name="event"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={items}
                    isSearchable
                    placeholder="Select category..."
                    onChange={(selectedOption) => field.onChange(selectedOption)}
                  />
                )}
              />
            </div>
            <div className="col-lg-12">
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    label="Description"
                    as="textarea"
                    className="textarea-height"
                    placeholder="Add Description here"
                  />
                )}
              />
            </div>
            <div className="col-lg-12">
              <div className="my-4 d-flex justify-content-end">
                <Button width="200px" text="Submit" type="submit" />
              </div>
            </div>
          </div>
        </form>
      </FormWrapper>
      <Modal show={addCategory} handleClose={() => setAddCategory(false)}>
        <div className="text-center">
          <h1>Add Category</h1>
          <img src={Line} alt="no-icon" />
        </div>
        <div className="modal-inner-content">
          <div className="d-flex gap-2 align-items-center">
            <Input
              label="Category Name"
              type="text"
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              placeholder="Name"
              marginBottom="0px"
              className="w-100"
            />
            <Button
              height="42px"
              width="43px"
              className="icon-button add-top-space"
              startIcon={<BiListPlus />}
              onClick={addItem}
            />
          </div>
          {items.length > 0 && (
            <div className="mt-4">
              <span>Categories</span>
              <ul className="add-list">
                {items.map((item, index) => (
                  <li
                    key={index}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    {item.label}
                    <button onClick={() => removeItem(index)} className="btn trash-button">
                      <BiSolidTrash />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        <div className="text-center">
          <Button width="180px" text="Close" onClick={() => setAddCategory(false)} />
        </div>
      </Modal>
    </>
  );
};

export default Index;
