import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom"; // Import useParams
import { IoMdArrowBack } from "react-icons/io";
import { FiEdit3 } from "react-icons/fi"; // For an edit icon
import Button from "../../../../components/Button";
import { AddEventWrapper } from "../../Tournaments/AddEvent/style"; // Re-using wrapper
import { TeamDetailsTabsWrapper } from "../../../../components/Profile/MyTeam/TeamDetails/style"; // Re-using tabs wrapper
import {Loader} from "../../../../components/Loader"; // For loading state
import { useGetScoringRuleByIdQuery } from "../../../../features/scoreRule/api"; // Import the specific query hook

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
  const { id } = useParams(); // Get the ID from the URL (e.g., /scoring/details/:id)

  const { data, isLoading, isError, error } = useGetScoringRuleByIdQuery(id);

  const scoringRule = data?.scores; // Assuming data directly contains the scoring rule object

  // Determine scoring type for display
  const scoringTypeDisplay =
    scoringRule?.scoringType === "fish_measurement_based"
      ? "Fish Measurement Based"
      : "Fish Type/Tag Based";

  if (isLoading) {
    return (
      <AddEventWrapper>
        <Loader /> {/* Show loader while fetching data */}
      </AddEventWrapper>
    );
  }

  if (isError) {
    return (
      <AddEventWrapper>
        <div className="alert alert-danger text-center">
          Failed to load scoring rule details.{" "}
          {error?.data?.message || error?.message || "Please try again."}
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

  console.log ("Scoring Rule Details:", scoringRule);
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
          onClick={() => navigate(`/admin-dashboard/scoring/edit/${id}`)} // Navigate to an edit page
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
              key={index} // Using index as key is okay for display if items don't reorder/delete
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

      {/* You might add more sections here if your schema has more fields */}
    </AddEventWrapper>
  );
};

export default ScoringRuleDetailsPage;
