import * as yup from "yup";
const currentYear = new Date().getFullYear();
export const getValidationSchema = (formType , options = {}) => {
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
        capacity: yup.string().trim().required("Capacity is required"),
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
      const { scoringMode } = options; 

      const fishNameValidation = yup.string().trim().required("Fish name is required.");

      const weightFields = {
        minWeight: yup.number().when("useWeight", {
          is: true,
          then: (schema) => schema.required("Min weight is required.")
            .typeError("Min weight must be a number.")
            .min(0, "Weight values cannot be negative."),
          otherwise: (schema) => schema.nullable().optional().transform(v => v === '' || v == null || isNaN(v) ? null : Number(v)),
        }),
        maxWeight: yup.number().when("useWeight", {
          is: true,
          then: (schema) => schema.required("Max weight is required.")
            .typeError("Max weight must be a number.")
            .min(0, "Weight values cannot be negative.")
            .test(
              'maxWeight-greater',
              'Max weight must be greater than Min weight.',
              function (value) {
                const { minWeight } = this.parent;
                if (typeof value === 'number' && typeof minWeight === 'number') {
                  return value > minWeight;
                }
                return true; 
              }
            ),
          otherwise: (schema) => schema.nullable().optional().transform(v => v === '' || v == null || isNaN(v) ? null : Number(v)),
        }),
      };

      const lengthFields = {
        minLength: yup.number().when("useLength", {
          is: true,
          then: (schema) => schema.required("Min length is required.")
            .typeError("Min length must be a number.")
            .min(0, "Length values cannot be negative."),
          otherwise: (schema) => schema.nullable().optional().transform(v => v === '' || v == null || isNaN(v) ? null : Number(v)),
        }),
        maxLength: yup.number().when("useLength", {
          is: true,
          then: (schema) => schema.required("Max length is required.")
            .typeError("Max length must be a number.")
            .min(0, "Length values cannot be negative.")
            .test(
              'maxLength-greater',
              'Max length must be greater than Min length.',
              function (value) {
                const { minLength } = this.parent;
                if (typeof value === 'number' && typeof minLength === 'number') {
                  return value > minLength;
                }
                return true; // Let other rules catch type errors
              }
            ),
          otherwise: (schema) => schema.nullable().optional().transform(v => v === '' || v == null || isNaN(v) ? null : Number(v)),
        }),
      };

      let scoringSchemaObject = yup.object({
        ruleName: yup.string().trim().required("Scoring rule name is required."),
        fishName: scoringMode === "weight" || scoringMode === "type" ? fishNameValidation : yup.string().optional(),
        useWeight: yup.boolean().optional(), // Only relevant for 'weight' mode
        useLength: yup.boolean().optional(), // Only relevant for 'weight' mode
        score: scoringMode === "weight"
          ? yup.number().required("A valid score is required.").typeError("Score must be a number.")
          : yup.number().nullable().optional().transform(v => v === '' || v == null || isNaN(v) ? null : Number(v)),
        fishPoints: scoringMode === "type"
          ? yup.number().required("Valid fish points are required.").typeError("Fish points must be a number.")
          : yup.number().nullable().optional().transform(v => v === '' || v == null || isNaN(v) ? null : Number(v)),
        ...(scoringMode === "weight" ? weightFields : {}),
        ...(scoringMode === "weight" ? lengthFields : {}),
      });

      if (scoringMode === "weight") {
        scoringSchemaObject = scoringSchemaObject.test(
          'at-least-one-measurement',
          "Please select at least one measurement type (Weight or Length).",
          function (value) {
            return value.useWeight || value.useLength;
          }
        );
      }

      return scoringSchemaObject;

    default:
      return yup.object({});
  }
};
