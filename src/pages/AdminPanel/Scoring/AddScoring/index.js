import { useState, useMemo, useCallback } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { ToastContainer, toast } from "react-toastify";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import Button from "../../../../components/Button/index";
import { AddEventWrapper } from "../../Tournaments/AddEvent/style";
import { TeamDetailsTabsWrapper } from "../../../../components/Profile/MyTeam/TeamDetails/style";
import { getValidationSchema } from "../../../../utils/validationSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { InputField } from "../../../../components/InputField";
import { useCreateScoringRuleMutation } from "../../../../features/scoreRule/api";

export const CheckboxField = ({
  label,
  extraProps,
  className = "",
  onChange,
}) => (
  <div className={`form-check ${className}`}>
    <input
      type="checkbox"
      className="form-check-input"
      {...extraProps}
      onChange={onChange}
      id={extraProps.name || label}
    />
    <label className="form-check-label" htmlFor={extraProps.name || label}>
      {label}
    </label>
  </div>
);

const AddScoringRuleForm = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createScoreRule] = useCreateScoringRuleMutation();
  const [scoringType, setScoringType] = useState("fish_measurement_based");

  // Build a Yup schema that adjusts based on scoringType
  const validationSchema = useMemo(() => {
    return getValidationSchema("scoringRule", { scoringType });
  }, [scoringType]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(validationSchema),
    defaultValues: {
      ruleName: "",
      fishRules: [
        {
          fishName: "",
          useWeight: false,
          minWeight: null,
          maxWeight: null,
          useLength: false,
          minLength: null,
          maxLength: null,
          points: null,
        },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "fishRules",
  });

  // Handler whenever you switch between “measurement” vs. “type/tag”
  const handleScoringModeChange = useCallback(
    (mode) => {
      const currentRuleName = watch("ruleName");
      const newScoringType =
        mode === "weight" ? "fish_measurement_based" : "fish_type_or_tag_based";
      setScoringType(newScoringType);

      // Reset just the fishRules array, but keep current ruleName intact
      reset({
        ruleName: currentRuleName,
        fishRules: [
          {
            fishName: "",
            points: null,
            useWeight:
              newScoringType === "fish_measurement_based" ? false : undefined,
            minWeight: null,
            maxWeight: null,
            useLength:
              newScoringType === "fish_measurement_based" ? false : undefined,
            minLength: null,
            maxLength: null,
          },
        ],
      });
    },
    [watch, reset]
  );

  const handleAddFishRule = () => {
    append({
      fishName: "",
      useWeight: false,
      minWeight: null,
      maxWeight: null,
      useLength: false,
      minLength: null,
      maxLength: null,
      points: null,
    });
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    // Build the payload exactly as the API expects
    const finalPayload = {
      ruleName: data.ruleName,
      scoringType: scoringType,
      fishRules: data.fishRules.map((rule) => {
        const processedRule = {
          fishName: rule.fishName,
          points: rule.points,
        };

        if (scoringType === "fish_measurement_based") {
          if (rule.useWeight) {
            processedRule.weight = {
              min: rule.minWeight,
              max: rule.maxWeight,
            };
          }
          if (rule.useLength) {
            processedRule.length = {
              min: rule.minLength,
              max: rule.maxLength,
            };
          }
        }
        return processedRule;
      }),
    };

    try {
      const response = await createScoreRule(finalPayload).unwrap();

      if (response.success) {
        toast.success("Scoring rule created successfully!");
        // Once it’s created, navigate back to the previous page
        navigate(-1);
      } else {
        // If the API returns success: false
        toast.error(response.message || "Failed to create scoring rule.");
      }
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.message ||
          "An error occurred while creating the scoring rule."
      );
      console.error("Scoring rule creation failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AddEventWrapper>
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
                className={`nav-link w-100 ${
                  scoringType === "fish_measurement_based" ? "active" : ""
                }`}
                onClick={() => handleScoringModeChange("weight")}
                role="tab"
                aria-selected={scoringType === "fish_measurement_based"}
              >
                Fish Measurement Based
              </button>
            </li>
            <li className="nav-item" style={{ flex: 1 }}>
              <button
                type="button"
                className={`nav-link w-100 ${
                  scoringType === "fish_type_or_tag_based" ? "active" : ""
                }`}
                onClick={() => handleScoringModeChange("type")}
                role="tab"
                aria-selected={scoringType === "fish_type_or_tag_based"}
              >
                Fish Type/Tag Based
              </button>
            </li>
          </ul>
        </TeamDetailsTabsWrapper>

        {/* Rule Name */}
        <div className="event-box mb-4">
          <h5>Rule Details</h5>
          <InputField
            label="Rule Name"
            placeholder="e.g., Marlin Weight Score, Specific Release Points"
            extraProps={register("ruleName")}
          />
          {errors.ruleName && (
            <p className="text-danger small mt-1">{errors.ruleName.message}</p>
          )}
        </div>

        {/* Fish Rules Array */}
        {fields.map((field, index) => {
          const useWeightChecked = watch(`fishRules.${index}.useWeight`);
          const useLengthChecked = watch(`fishRules.${index}.useLength`);

          return (
            <div
              key={field.id}
              className="event-box mb-4 p-4 border rounded-3 bg-light position-relative"
            >
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
                  title="Remove this rule"
                >
                  <FiTrash2 />
                </button>
              )}
              <h5>Fish Rule #{index + 1}</h5>

              <InputField
                label="Name of the Fish / Type or Tag"
                placeholder="e.g., Largemouth Bass, Released Marlin"
                extraProps={register(`fishRules.${index}.fishName`)}
                className="mb-3"
              />
              {errors.fishRules?.[index]?.fishName && (
                <p className="text-danger small mt-1">
                  {errors.fishRules[index].fishName.message}
                </p>
              )}

              {scoringType === "fish_measurement_based" && (
                <>
                  <div className="mb-3">
                    <label className="form-label d-block">
                      Measurement Criteria:
                    </label>
                    {errors.fishRules?.[index]?.[""] &&
                      errors.fishRules[index][""].type ===
                        "at-least-one-measurement" && (
                        <p className="text-danger small mt-1">
                          {errors.fishRules[index][""].message}
                        </p>
                      )}
                    {/* <CheckboxField
                      label="Use Weight"
                      extraProps={register(`fishRules.${index}.useWeight`)}
                      classNam
                      e="mb-2"
                    /> */}
                    <CheckboxField
                      label="Use Weight"
                      extraProps={register(`fishRules.${index}.useWeight`)}
                      className="mb-2"
                      onChange={(e) => {
                        setValue(
                          `fishRules.${index}.useWeight`,
                          e.target.checked
                        );
                        if (e.target.checked) {
                          setValue(`fishRules.${index}.useLength`, false);
                        }
                      }}
                    />
                    {useWeightChecked && (
                      <div className="ps-3 ms-1 border-start">
                        <InputField
                          label="Min Weight"
                          type="number"
                          placeholder="e.g., 10"
                          extraProps={register(`fishRules.${index}.minWeight`, {
                            valueAsNumber: true,
                          })}
                          className="mt-2 mb-2"
                        />
                        {errors.fishRules?.[index]?.minWeight && (
                          <p className="text-danger small mt-1">
                            {errors.fishRules[index].minWeight.message}
                          </p>
                        )}
                        <InputField
                          label="Max Weight"
                          type="number"
                          placeholder="e.g., 100"
                          extraProps={register(`fishRules.${index}.maxWeight`, {
                            valueAsNumber: true,
                          })}
                          className="mb-2"
                        />
                        {errors.fishRules?.[index]?.maxWeight && (
                          <p className="text-danger small mt-1">
                            {errors.fishRules[index].maxWeight.message}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mb-3">
                    {/* <CheckboxField
                      label="Use Length"
                      extraProps={register(`fishRules.${index}.useLength`)}
                      className="mb-2"
                    /> */}
                    <CheckboxField
                      label="Use Length"
                      extraProps={register(`fishRules.${index}.useLength`)}
                      className="mb-2"
                      onChange={(e) => {
                        setValue(
                          `fishRules.${index}.useLength`,
                          e.target.checked
                        );
                        if (e.target.checked) {
                          setValue(`fishRules.${index}.useWeight`, false);
                        }
                      }}
                    />
                    {useLengthChecked && (
                      <div className="ps-3 ms-1 border-start">
                        <InputField
                          label="Min Length"
                          type="number"
                          placeholder="e.g., 20"
                          extraProps={register(`fishRules.${index}.minLength`, {
                            valueAsNumber: true,
                          })}
                          className="mt-2 mb-2"
                        />
                        {errors.fishRules?.[index]?.minLength && (
                          <p className="text-danger small mt-1">
                            {errors.fishRules[index].minLength.message}
                          </p>
                        )}
                        <InputField
                          label="Max Length"
                          type="number"
                          placeholder="e.g., 50"
                          extraProps={register(`fishRules.${index}.maxLength`, {
                            valueAsNumber: true,
                          })}
                          className="mb-2"
                        />
                        {errors.fishRules?.[index]?.maxLength && (
                          <p className="text-danger small mt-1">
                            {errors.fishRules[index].maxLength.message}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </>
              )}

              <InputField
                label="Points Awarded"
                type="number"
                placeholder="e.g., 50"
                extraProps={register(`fishRules.${index}.points`, {
                  valueAsNumber: true,
                })}
                className="mt-3"
              />
              {errors.fishRules?.[index]?.points && (
                <p className="text-danger small mt-1">
                  {errors.fishRules[index].points.message}
                </p>
              )}
            </div>
          );
        })}

        {/* Submit Button */}
        <div className="d-flex justify-content-between mb-4">
          <Button
            type="button"
            startIcon={<FiPlus />}
            text="Add Another Fish Rule"
            onClick={handleAddFishRule}
            disabled={isSubmitting}
          />
          <Button
            startIcon={<FiPlus />}
            type="submit"
            text={isSubmitting ? "Creating..." : "Create Rule"}
            disabled={isSubmitting}
            showLoader={isSubmitting}
          />
        </div>
      </form>
    </AddEventWrapper>
  );
};

export default AddScoringRuleForm;
