import * as yup from "yup";
const currentYear = new Date().getFullYear();
export const getValidationSchema = (formType, options = {}) => {
  switch (formType) {
    case "login":
      return yup.object({
        email: yup
          .string()
          .trim()
          .email("Invalid email format")
          .required("Email is required"),
        password: yup
          .string()
          .trim()
          .min(6, "Password must be at least 6 characters")
          .required("Password is required"),
      });

    case "register":
      return yup.object({
        firstName: yup.string().trim().required("First Name is required"),
        lastName: yup.string().trim().required("Last Name is required"),
        email: yup
          .string()
          .trim()
          .email("Invalid email format")
          .required("Email is required"),
        password: yup
          .string()
          .trim()
          .min(6, "Password must be at least 6 characters")
          .required("Password is required"),
        password_confirmation: yup
          .string()
          .trim()
          .oneOf([yup.ref("password")], "Passwords must match")
          .required("Confirm Password is required"),
      });

    case "boatForm":
      return yup.object({
        boatName: yup.string().trim().required("Boat Name is required"),
        boatCategory: yup.string().trim().required("Boat Category is required"),
        capacity: yup
          .number()
          .typeError("Capacity must be a number")
          .required("Capacity is required"),
        boatLength: yup
          .number()
          .typeError("Boat Length must be a number")
          .required("Boat Length is required"),
        yearBuilt: yup
          .number()
          .typeError("Year Built must be a number")
          .required("Year Built is required")
          .min(2000, "Year must be 2000 or later")
          .max(currentYear, `Year cannot be later than ${currentYear}`),
        boatManufacturer: yup
          .string()
          .required("Boat Manufacturer is required"),
        engineModel: yup
          .number()
          .typeError("Engine Model must be a number")
          .required("Engine Model is required"),
        poweredBy: yup.string().trim().required("Powered By is required"),
        maxCruisingSpeed: yup.string().required("Cruising Speed is required"),
        comments: yup.string().trim().optional(),
        zipCode: yup.string().required("Zip Code is required"),
        country: yup.string().required("Country is required"),
        state: yup.string().required("State is required"),
      });
    case "tournament":
      return yup.object({
        tournament_category: yup.string().required("Tournament is required"),
        team_name: yup.string().trim().required("Team Name is required"),
        email: yup
          .string()
          .trim()
          .email("Invalid email format")
          .required("Email is required"),
        captain_name: yup.string().trim().required("Captain Name is required"),
        boat_name: yup.string().trim().required("Boat Name is required"),
        angler_name: yup.string().trim().required("Angler Name is required"),
        number_of_team_members: yup
          .number()
          .typeError("Must be a number")
          .min(1, "At least 1 team member required")
          .max(10, "Maximum 10 team members allowed")
          .required("Number of team members is required"),
      });

    case "tournamentEdit":
      return yup.object().shape({
        boat_name: yup.string().required("Boat name is required"),
        email: yup
          .string()
          .email("Invalid email")
          .required("Email is required"),
        captain_name: yup.string().required("Captain name is required"),
        angler_name: yup.string().required("Event name is required"),
        city: yup.string().required("City is required"),
        phone: yup.string().required("Phone is required"),
        state: yup.string().required("State is required"),
        address: yup.string().required("Address is required"),
      });

    case "category":
      return yup.object({
        title: yup.string().trim().required("Title is required"),
        event: yup.object().shape({
          value: yup.string().required("Event selection is required"),
          label: yup.string().required(),
        }),
        description: yup
          .string()
          .trim()
          .min(10, "Description must be at least 10 characters")
          .max(500, "Description cannot exceed 500 characters")
          .required("Description is required"),
      });
    // case "thread":
    //   return yup.object({
    //     title: yup.string().trim().required("Title is required"),
    //     description: yup.string().trim().required("Description is required"),
    //   });
    case "tournamentEvent":
      return yup.object({
        name: yup.string().trim().required("Event name is required"),
        description: yup.string().trim().required("Description is required"),
        startDate: yup.string().required("Start date is required"),
        endDate: yup.string().required("End date is required"),
        imageURL: yup.string().required("Image URL is required"),
        tournamentImageURL: yup
          .string()
          .required("Tournament image URL is required"),
        parentTournament: yup
          .string()
          .required("Tournament Category reference is required")
          .matches(/^[0-9a-fA-F]{24}$/, "Invalid tournament category ID"),

        scheduleOfEvents: yup
          .array()
          .of(
            yup.object({
              label: yup.string().required("Schedule Label is required"),
              value: yup.string().required("Schedule Value is required"),
            })
          )
          .min(1, "At least one schedule event is required"),

        eventDays: yup
          .array()
          .of(
            yup.object({
              date: yup.string().required("Event Date is required"),
              linesIn: yup.string().required("Event Lines In is required"),
              linesOut: yup.string().required("Event Lines Out is required"),
              boatsBack: yup.string().required("Event Boats Back is required"),
              scaleOpen: yup.string().required("Event Scale is required"),
            })
          )
          .min(1, "At least one event day is required"),

        awardsCeremony: yup
          .array()
          .of(
            yup.object({
              label: yup.string().required("Awards Label is required"),
              value: yup.string().required("Awards Value is required"),
            })
          )
          .min(1, "At least one awards field is required"),

        dinnerCeremony: yup
          .array()
          .of(
            yup.object({
              label: yup.string().required("Dinner Label is required"),
              value: yup.string().required("Dinner Value is required"),
            })
          )
          .min(1, "At least one dinner field is required"),

        rules: yup
          .array()
          .of(
            yup.object({
              label: yup.string().required("Rules Label is required"),
              value: yup.string().required("Rules Value is required"),
            })
          )
          .min(1, "At least one rules field is required"),
      });

    case "scoringRule":
      const { scoringType } = options; // This will be "fish_measurement_based" or "fish_type_or_tag_based"

      // Helper function to handle nullable numbers
      // Transforms empty string or null to null, otherwise to number
      const nullableNumber = () =>
        yup
          .number()
          .nullable(true)
          .transform((value) => {
            if (value === "" || value === null || isNaN(value)) {
              return null;
            }
            return Number(value);
          });

      // Base schema for any fish rule
      const baseFishRuleSchema = yup.object().shape({
        fishName: yup.string().trim().required("Fish name is required."),
        // Points are always required for any fish rule
        points: nullableNumber()
          .required("Points are required.")
          .min(0, "Points cannot be negative."),
      });

      // Schema for Measurement-Based Fish Rules
      const measurementBasedFishRuleSchema = baseFishRuleSchema
        .shape({
          useWeight: yup.boolean(),
          minWeight: nullableNumber().when("useWeight", {
            is: true,
            then: (schema) =>
              schema
                .required("Min weight is required.")
                .min(0, "Min weight cannot be negative.")
                .test(
                  "minWeight-less-than-max",
                  "Min weight must be less than Max weight.",
                  function (value) {
                    const { maxWeight } = this.parent;
                    // Only validate if both are numbers and useWeight is true
                    if (
                      value !== null &&
                      maxWeight !== null &&
                      typeof value === "number" &&
                      typeof maxWeight === "number" &&
                      this.parent.useWeight
                    ) {
                      return value < maxWeight;
                    }
                    return true; // Let required or other rules handle initial state
                  }
                ),
            otherwise: (schema) => schema.strip(), // Remove from validation if not used
          }),
          maxWeight: nullableNumber().when("useWeight", {
            is: true,
            then: (schema) =>
              schema
                .required("Max weight is required.")
                .min(0, "Max weight cannot be negative.")
                .test(
                  "maxWeight-greater-than-min",
                  "Max weight must be greater than Min weight.",
                  function (value) {
                    const { minWeight } = this.parent;
                    // Only validate if both are numbers and useWeight is true
                    if (
                      value !== null &&
                      minWeight !== null &&
                      typeof value === "number" &&
                      typeof minWeight === "number" &&
                      this.parent.useWeight
                    ) {
                      return value > minWeight;
                    }
                    return true; // Let required or other rules handle initial state
                  }
                ),
            otherwise: (schema) => schema.strip(), // Remove from validation if not used
          }),
          useLength: yup.boolean(),
          minLength: nullableNumber().when("useLength", {
            is: true,
            then: (schema) =>
              schema
                .required("Min length is required.")
                .min(0, "Min length cannot be negative.")
                .test(
                  "minLength-less-than-max",
                  "Min length must be less than Max length.",
                  function (value) {
                    const { maxLength } = this.parent;
                    // Only validate if both are numbers and useLength is true
                    if (
                      value !== null &&
                      maxLength !== null &&
                      typeof value === "number" &&
                      typeof maxLength === "number" &&
                      this.parent.useLength
                    ) {
                      return value < maxLength;
                    }
                    return true; // Let required or other rules handle initial state
                  }
                ),
            otherwise: (schema) => schema.strip(), // Remove from validation if not used
          }),
          maxLength: nullableNumber().when("useLength", {
            is: true,
            then: (schema) =>
              schema
                .required("Max length is required.")
                .min(0, "Max length cannot be negative.")
                .test(
                  "maxLength-greater-than-min",
                  "Max length must be greater than Min length.",
                  function (value) {
                    const { minLength } = this.parent;
                    // Only validate if both are numbers and useLength is true
                    if (
                      value !== null &&
                      minLength !== null &&
                      typeof value === "number" &&
                      typeof minLength === "number" &&
                      this.parent.useLength
                    ) {
                      return value > minLength;
                    }
                    return true; // Let required or other rules handle initial state
                  }
                ),
            otherwise: (schema) => schema.strip(), // Remove from validation if not used
          }),
        })
        .test(
          "at-least-one-measurement",
          "At least one of Weight or Length must be selected for this rule.",
          function (value) {
            const { useWeight, useLength } = value;
            // This test only applies if the overall scoringType is "fish_measurement_based"
            // AND neither weight nor length is selected for THIS specific rule.
            if (
              scoringType === "fish_measurement_based" &&
              !useWeight &&
              !useLength
            ) {
              // This error will be attached to the specific fishRule object
              return this.createError({
                path: this.path,
                message: this.options.message,
              });
            }
            return true;
          }
        );

      // Main Scoring Rule Schema
      return yup.object().shape({
        ruleName: yup
          .string()
          .trim()
          .required("Scoring rule name is required."),
        fishRules: yup
          .array()
          .of(
            // Conditionally apply the schema for each item in the array
            scoringType === "fish_measurement_based"
              ? measurementBasedFishRuleSchema
              : baseFishRuleSchema // For "fish_type_or_tag_based" mode, just use the base schema
          )
          .min(1, "At least one fish rule is required.") // Ensure at least one rule exists
          .required("At least one fish rule is required."), // Array itself must exist
      });

    default:
      return yup.object({});
  }
};
