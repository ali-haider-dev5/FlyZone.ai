import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { ToastContainer, toast } from "react-toastify";
import { FiPlus } from "react-icons/fi";
import Button from "../../../../components/Button/index";
import { AddEventWrapper } from "../../Tournaments/AddEvent/style"; 
import { TeamDetailsTabsWrapper } from "../../../../components/Profile/MyTeam/TeamDetails/style";
import { getValidationSchema } from '../../../../utils/validationSchema';
import { yupResolver } from '@hookform/resolvers/yup';
import { InputField } from "../../../../components/InputField";

const CheckboxField = ({ label, extraProps, className = "" }) => (
  <div className={`form-check ${className}`}>
    <input type="checkbox" className="form-check-input" {...extraProps} id={extraProps.name || label} />
    <label className="form-check-label" htmlFor={extraProps.name || label}>
      {label}
    </label>
  </div>
);

const AddScoringRuleForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [scoringMode, setScoringMode] = useState("weight");

  const validationSchema = useMemo(() => {
    return getValidationSchema('scoringRule', { scoringMode });
  }, [scoringMode]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors }
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(validationSchema),
    defaultValues: {
      ruleName: "",
      fishName: "",
      score: null,
      useWeight: false,
      minWeight: null,
      maxWeight: null,
      useLength: false,
      minLength: null,
      maxLength: null,
      fishPoints: null,
    },
  });

  const pathSegments = location.pathname.split("/");
  const parentId = pathSegments[pathSegments.length - 1]; 

  const useWeightChecked = watch("useWeight");
  const useLengthChecked = watch("useLength");

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    let finalPayload = {
      ruleName: data.ruleName,
      scoringMode: scoringMode,
      fishName: data.fishName,
    };

    if (scoringMode === "weight") {
      finalPayload = {
        ...finalPayload,
        score: data.score,
        useWeight: data.useWeight,
        useLength: data.useLength,
      };
      if (data.useWeight) {
        finalPayload.minWeight = data.minWeight;
        finalPayload.maxWeight = data.maxWeight;
      }
      if (data.useLength) {
        finalPayload.minLength = data.minLength;
        finalPayload.maxLength = data.maxLength;
      }
    } else { // type
      finalPayload.fishPoints = data.fishPoints;
    }

    console.log("Submitting Scoring Rule (Yup validated):", finalPayload);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); 
      toast.success("Scoring rule created successfully!");
      reset();
      setScoringMode("weight");
    } catch (error) {
      toast.error(error?.data?.message || error?.message || "An error occurred while creating the scoring rule.");
      console.error("Scoring rule creation failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleScoringModeChange = (mode) => {
    const currentRuleName = watch("ruleName");
    setScoringMode(mode);
    reset({
      ruleName: currentRuleName,
      fishName: "",
      score: null,
      useWeight: mode === "weight" ? false : undefined,
      minWeight: null,
      maxWeight: null,
      useLength: mode === "weight" ? false : undefined,
      minLength: null,
      maxLength: null,
      fishPoints: null,
    });
  };

  return (
    <AddEventWrapper> {/* Consider renaming this styled-component for better semantic meaning */}
      <ToastContainer position="top-right" autoClose={3000} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="mb-0">
            <IoMdArrowBack
              className="cursor-pointer me-2"
              onClick={() => navigate(-1)}
            />
            Add New Scoring Rule
          </h4>
          <Button
            startIcon={<FiPlus />}
            type="submit"
            text="Create Rule"
            disabled={isSubmitting}
            showLoader={isSubmitting}
          />
        </div>

        <TeamDetailsTabsWrapper>
          <ul
            className="nav nav-pills mb-3 d-flex flex-row chat-header-tabs team-details-header"
            id="pills-tab"
            role="tablist"
          >
            <li className="nav-item" style={{ flex: 1 }}>
              <button
                type="button"
                className={`nav-link w-100 ${scoringMode === "weight" ? "active" : ""}`}
                onClick={() => handleScoringModeChange("weight")}
                role="tab"
                aria-selected={scoringMode === "weight"}
              >
                Fish Measurement Based
              </button>
            </li>
            <li className="nav-item" style={{ flex: 1 }}>
              <button
                type="button"
                className={`nav-link w-100 ${scoringMode === "type" ? "active" : ""}`}
                onClick={() => handleScoringModeChange("type")}
                role="tab"
                aria-selected={scoringMode === "type"}
              >
                Fish Type/Tag Based
              </button>
            </li>
          </ul>
        </TeamDetailsTabsWrapper>

        <div className="event-box mb-4">
          <h5>Rule Details</h5>
          <InputField
            label="Rule Name"
            placeholder="e.g., Marlin Weight Score, Specific Release Points"
            extraProps={register("ruleName")}
          />
          {errors.ruleName && <p className="text-danger small mt-1">{errors.ruleName.message}</p>}
        </div>

        {scoringMode === "weight" && (
          <div className="event-box mb-4">
            <h5>Fish Measurement Scoring Details</h5>
            <InputField
              label="Name of the Fish"
              placeholder="e.g., Marlin, Tuna"
              extraProps={register("fishName")}
              className="mb-3"
            />
            {errors.fishName && <p className="text-danger small mt-1">{errors.fishName.message}</p>}

            <div className="mb-3">
              <label className="form-label d-block">Measurement Criteria:</label>
              {/* Display root-level error for at-least-one-measurement if it exists */}
              {errors[''] && errors[''].type === 'at-least-one-measurement' && (
                 <p className="text-danger small mt-1">{errors[''].message}</p>
              )}
              <CheckboxField
                label="Use Weight"
                extraProps={{ ...register("useWeight") }}
                className="mb-2"
              />
              {useWeightChecked && (
                <div className="ps-3 ms-1 border-start">
                  <InputField
                    label="Min Weight (lbs/kg)"
                    type="number"
                    placeholder="e.g., 10"
                    extraProps={register("minWeight")}
                    className="mt-2 mb-2"
                  />
                  {errors.minWeight && <p className="text-danger small mt-1">{errors.minWeight.message}</p>}
                  <InputField
                    label="Max Weight (lbs/kg)"
                    type="number"
                    placeholder="e.g., 100"
                    extraProps={register("maxWeight")}
                    className="mb-2"
                  />
                  {errors.maxWeight && <p className="text-danger small mt-1">{errors.maxWeight.message}</p>}
                </div>
              )}
            </div>

            <div className="mb-3">
              <CheckboxField
                label="Use Length"
                extraProps={{ ...register("useLength") }}
                className="mb-2"
              />
              {useLengthChecked && (
                <div className="ps-3 ms-1 border-start">
                  <InputField
                    label="Min Length (in/cm)"
                    type="number"
                    placeholder="e.g., 20"
                    extraProps={register("minLength")}
                    className="mt-2 mb-2"
                  />
                  {errors.minLength && <p className="text-danger small mt-1">{errors.minLength.message}</p>}
                  <InputField
                    label="Max Length (in/cm)"
                    type="number"
                    placeholder="e.g., 50"
                    extraProps={register("maxLength")}
                    className="mb-2"
                  />
                  {errors.maxLength && <p className="text-danger small mt-1">{errors.maxLength.message}</p>}
                </div>
              )}
            </div>

            <InputField
              label="Score / Points Awarded"
              type="number"
              placeholder="e.g., 100"
              extraProps={register("score")}
              className="mt-3"
            />
            {errors.score && <p className="text-danger small mt-1">{errors.score.message}</p>}
          </div>
        )}

        {scoringMode === "type" && (
          <div className="event-box mb-4">
            <h5>Fish Type / Tag Scoring Details</h5>
            <InputField
              label="Name/Type of Fish or Tag"
              placeholder="e.g., Released Marlin, Tagged Bluefin"
              extraProps={register("fishName")}
              className="mb-3"
            />
            {errors.fishName && <p className="text-danger small mt-1">{errors.fishName.message}</p>}
            <InputField
              label="Fish Points"
              type="number"
              placeholder="e.g., 50"
              extraProps={register("fishPoints")}
            />
            {errors.fishPoints && <p className="text-danger small mt-1">{errors.fishPoints.message}</p>}
          </div>
        )}
      </form>
    </AddEventWrapper>
  );
};

export default AddScoringRuleForm;