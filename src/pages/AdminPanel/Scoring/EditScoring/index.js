import { useState, useMemo, useCallback, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { ToastContainer, toast } from "react-toastify";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import Button from "../../../../components/Button/index";
import { AddEventWrapper } from "../../Tournaments/AddEvent/style";
import { TeamDetailsTabsWrapper } from "../../../../components/Profile/MyTeam/TeamDetails/style";
import { getValidationSchema } from "../../../../utils/validationSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { InputField } from "../../../../components/InputField";
import {
  useGetScoringRuleByIdQuery,
  useUpdateScoringRuleMutation,
} from "../../../../features/scoreRule/api";

const CheckboxField = ({ label, extraProps, className = "" }) => (
  <div className={`form-check ${className}`}>
    <input
      type="checkbox"
      className="form-check-input"
      {...extraProps}
      id={extraProps.name || label.replace(/\s+/g, '-')}
    />
    <label className="form-check-label" htmlFor={extraProps.name || label.replace(/\s+/g, '-') }>
      {label}
    </label>
  </div>
);

const EditScoringRuleForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    data: ruledata,
    isLoading,
    isFetching,
    error,
  } = useGetScoringRuleByIdQuery(id, { skip: !id });

  const [updateScoreRule] = useUpdateScoringRuleMutation();
  
  const [scoringType, setScoringType] = useState("fish_measurement_based");

  const validationSchema = useMemo(() => {
    return getValidationSchema("scoringRule", { scoringType });
  }, [scoringType]);

  const defaultFormValues = useMemo(() => ({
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
  }), []);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    control,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(validationSchema),
    defaultValues: defaultFormValues,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "fishRules",
  });

  useEffect(() => {
    const scoringRuleData = ruledata?.scores;
    if (scoringRuleData) {
      setScoringType(scoringRuleData.scoringType || "fish_measurement_based");
      reset({
        ruleName: scoringRuleData.ruleName || "",
        fishRules: (scoringRuleData.fishRules || []).map((rule) => ({
          fishName: rule.fishName || "",
          points: rule.points === undefined ? null : Number(rule.points),
          useWeight: !!rule.weight,
          minWeight: rule.weight?.min === undefined ? null : Number(rule.weight.min),
          maxWeight: rule.weight?.max === undefined ? null : Number(rule.weight.max),
          useLength: !!rule.length,
          minLength: rule.length?.min === undefined ? null : Number(rule.length.min),
          maxLength: rule.length?.max === undefined ? null : Number(rule.length.max),
        })),
      });
    } else if (!isLoading && !isFetching && ruledata === undefined && id) {
        console.warn("Scoring rule data or scores property not found in API response:", ruledata);
    }
  }, [ruledata, reset, isLoading, isFetching, id]);

  const onSubmit = async (data) => {
    setIsSubmitting(true);

    const finalPayload = {
      ruleName: data.ruleName,
      scoringType: scoringType,
      fishRules: data.fishRules.map((rule) => {
        const processedRule = {
          fishName: rule.fishName,
          points: rule.points === null || rule.points === "" ? null : Number(rule.points),
        };

        if (scoringType === "fish_measurement_based") {
          if (rule.useWeight) {
            processedRule.weight = {
              min: rule.minWeight === null || rule.minWeight === "" ? null : Number(rule.minWeight),
              max: rule.maxWeight === null || rule.maxWeight === "" ? null : Number(rule.maxWeight),
            };
          }
          if (rule.useLength) {
            processedRule.length = {
              min: rule.minLength === null || rule.minLength === "" ? null : Number(rule.minLength),
              max: rule.maxLength === null || rule.maxLength === "" ? null : Number(rule.maxLength),
            };
          }
        }
        return processedRule;
      }),
    };

    try {
      const response = await updateScoreRule({
        id: id,
        payload: finalPayload,
      }).unwrap();

      if (response.success) {
        toast.success(response.message || "Scoring rule updated successfully!");
        navigate(-1);
      } else {
        toast.error(response.message || "Failed to update scoring rule.");
      }
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.message ||
          "An error occurred while updating the scoring rule."
      );
      console.error("Scoring rule update failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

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

  if (isLoading || isFetching) {
    return (
      <AddEventWrapper>
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ minHeight: "200px" }}
        >
          Loading scoring rule...
        </div>
      </AddEventWrapper>
    );
  }

  if (error) {
    return (
      <AddEventWrapper>
        <div className="alert alert-danger text-center">
          Error loading scoring rule:{" "}
          {error?.data?.message || error?.message || "Unknown error"}
        </div>
      </AddEventWrapper>
    );
  }

  if (!ruledata || !ruledata.scores) {
    if (!id) return <AddEventWrapper><div className="alert alert-warning text-center">No rule ID provided.</div></AddEventWrapper>;
    return (
      <AddEventWrapper>
        <div className="alert alert-warning text-center">
          Scoring rule not found or data is in an unexpected format.
        </div>
      </AddEventWrapper>
    );
  }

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
            Edit Scoring Rule
          </h4>
          <Button
            startIcon={<FiPlus />}
            type="submit"
            text="Update Rule"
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
                className={`nav-link w-100 ${
                  scoringType === "fish_measurement_based" ? "active" : ""
                }`}
                onClick={() => setScoringType("fish_measurement_based")}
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
                onClick={() => setScoringType("fish_type_or_tag_based")}
                role="tab"
                aria-selected={scoringType === "fish_type_or_tag_based"}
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
          {errors.ruleName && (
            <p className="text-danger small mt-1">{errors.ruleName.message}</p>
          )}
        </div>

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
                     errors.fishRules[index][""].type === "at-least-one-measurement" && (
                      <p className="text-danger small mt-1">
                        {errors.fishRules[index][""].message}
                      </p>
                    )}
                    <CheckboxField
                      label="Use Weight"
                      extraProps={register(`fishRules.${index}.useWeight`)}
                      className="mb-2"
                    />
                    {useWeightChecked && (
                      <div className="ps-3 ms-1 border-start">
                        <InputField
                          label="Min Weight (lbs/kg)"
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
                          label="Max Weight (lbs/kg)"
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
                    <CheckboxField
                      label="Use Length"
                      extraProps={register(`fishRules.${index}.useLength`)}
                      className="mb-2"
                    />
                    {useLengthChecked && (
                      <div className="ps-3 ms-1 border-start">
                        <InputField
                          label="Min Length (in/cm)"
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
                          label="Max Length (in/cm)"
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

        <div className="d-flex justify-content-end mb-4">
          <Button
            type="button"
            startIcon={<FiPlus />}
            text="Add Another Fish Rule"
            onClick={handleAddFishRule}
            variant="secondary"
          />
        </div>
      </form>
    </AddEventWrapper>
  );
};

export default EditScoringRuleForm;