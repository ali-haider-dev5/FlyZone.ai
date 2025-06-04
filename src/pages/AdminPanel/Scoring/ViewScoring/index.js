import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";
import { FiEdit3 } from "react-icons/fi";
import Button from "../../../../components/Button";
import { AddEventWrapper } from "../../Tournaments/AddEvent/style";
import { TeamDetailsTabsWrapper } from "../../../../components/Profile/MyTeam/TeamDetails/style";
import { Loader } from "../../../../components/Loader";
import { useGetScoringRuleByIdMutation } from "../../../../features/scoreRule/api";

// Helper to format measurement ranges
const formatMeasurement = (min, max, unit) => {
  if (min !== null && max !== null) {
    return `${min} - ${max} ${unit}`;
  } else if (min !== null) {
    return `Min: ${min} ${unit}`;
  } else if (max !== null) {
    return `Max: ${max} ${unit}`;
  }
  return "N/A";
};

const ScoringRuleDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  // 1) Mutation hook returns [triggerFn, resultObj]
  const [getScoringRuleById, { data, isLoading: isFetching, error: fetchError }] =
    useGetScoringRuleByIdMutation();

  // 2) Local state holds the fetched scoringRule and loading/error flags
  const [scoringRule, setScoringRule] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // 3) Trigger fetch when component mounts or id changes
  useEffect(() => {
    if (!id) return;

    const fetchRule = async () => {
      setIsLoading(true);
      setIsError(false);
      try {
        const response = await getScoringRuleById(id).unwrap();
        // Assume API shape: { success: true, scores: { … } }
        if (response.success && response.scores) {
          setScoringRule(response.scores);
        } else {
          // If success: false or no `scores` property
          setScoringRule(null);
          setIsError(true);
          setErrorMsg(response.message || "Scoring rule not found.");
        }
      } catch (err) {
        setScoringRule(null);
        setIsError(true);
        setErrorMsg(
          err?.data?.message || err?.message || "Failed to fetch scoring rule."
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchRule();
  }, [id, getScoringRuleById]);

  // 4) Determine display string for scoring type
  const scoringTypeDisplay =
    scoringRule?.scoringType === "fish_measurement_based"
      ? "Fish Measurement Based"
      : "Fish Type/Tag Based";

  // 5) Render loading, error, or the details
  if (isLoading) {
    return (
      <AddEventWrapper>
        <Loader />
      </AddEventWrapper>
    );
  }

  if (isError) {
    return (
      <AddEventWrapper>
        <div className="alert alert-danger text-center">
          {errorMsg}
        </div>
        <Button onClick={() => navigate(-1)} text="Go Back" className="mt-3" />
      </AddEventWrapper>
    );
  }

  if (!scoringRule) {
    return (
      <AddEventWrapper>
        <div className="alert alert-warning text-center">
          Scoring rule not found.
        </div>
        <Button onClick={() => navigate(-1)} text="Go Back" className="mt-3" />
      </AddEventWrapper>
    );
  }

  return (
    <AddEventWrapper>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">
          <IoMdArrowBack
            className="cursor-pointer me-2"
            onClick={() => navigate(-1)}
          />
          Scoring Rule Details
        </h4>
        <Button
          startIcon={<FiEdit3 />}
          onClick={() => navigate(`/admin-dashboard/scoring/edit/${id}`)}
          text="Edit Rule"
        />
      </div>

      <div className="event-box mb-4">
        <h5>Rule Name</h5>
        <p className="detail-text">{scoringRule.ruleName}</p>
      </div>

      <div className="event-box mb-4">
        <h5>Scoring Type</h5>
        <p className="detail-text">{scoringTypeDisplay}</p>
      </div>

      {/* Display Fish Rules */}
      {scoringRule.fishRules && scoringRule.fishRules.length > 0 && (
        <div className="mb-4">
          <h5>Individual Fish Rules</h5>
          {scoringRule.fishRules.map((rule, index) => (
            <div
              key={index}
              className="event-box mb-3 p-4 border rounded-3 bg-light"
            >
              <h6>Fish Rule #{index + 1}</h6>
              <p className="detail-text">
                <strong>Fish Name:</strong> {rule.fishName}
              </p>
              {scoringRule.scoringType === "fish_measurement_based" && (
                <>
                  {rule.weight && (
                    <p className="detail-text">
                      <strong>Weight:</strong>{" "}
                      {formatMeasurement(
                        rule.weight.min,
                        rule.weight.max,
                        "lbs/kg"
                      )}
                    </p>
                  )}
                  {rule.length && (
                    <p className="detail-text">
                      <strong>Length:</strong>{" "}
                      {formatMeasurement(
                        rule.length.min,
                        rule.length.max,
                        "in/cm"
                      )}
                    </p>
                  )}
                </>
              )}
              <p className="detail-text">
                <strong>Points:</strong> {rule.points}
              </p>
            </div>
          ))}
        </div>
      )}
    </AddEventWrapper>
  );
};

export default ScoringRuleDetailsPage;
