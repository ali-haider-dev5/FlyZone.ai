import axios from "axios";

export const fetchTournamentData = async () => {
  try {
    const response = await axios.get(
      "https://flyzone.ai/flyzone_laravel/api/tournaments",
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    if (response.data) {
      const wahooOpen = { day_1: [], day_2: [] };
      const chubcay = { day_1: [], day_2: [] };
      const chubcayOpen = { day_1: [], day_2: [] };
      const chubcayInvitational = { day_1: [], day_2: [] };

      response.data.forEach((record) => {
        const data = {
          id: record.id,
          email: record.email,
          team_name: record.team_name,
          boat_name: record.boat_name,
          captain_name: record.captain_name,
          fish_weights: [],
          fish_weights_id: null,
        };

        if (record.fish_weights.length > 0) {
          let d1 = { ...data };
          let d2 = { ...data };

          record.fish_weights.forEach((fw) => {
            const day = parseInt(fw.day_number, 10);

            if (day === 1) {
              d1 = {
                ...d1,
                fish_weights: fw.fish_weight,
                fish_weights_id: fw.id,
              };
            }

            if (day === 2) {
              d2 = {
                ...d2,
                fish_weights: fw.fish_weight,
                fish_weights_id: fw.id,
              };
            }
          });

          if (record.tournament_category === "Blue Marline Cove Wahoo Open") {
            wahooOpen.day_1.push(d1);
            wahooOpen.day_2.push(d2);
          } else if (record.tournament_category === "Chub Cay Classic") {
            chubcay.day_1.push(d1);
            chubcay.day_2.push(d2);
          } else if (record.tournament_category === "Chub Cay Open") {
            chubcayOpen.day_1.push(d1);
            chubcayOpen.day_2.push(d2);
          } else if (record.tournament_category === "Chub Cay Invitational") {
            chubcayInvitational.day_1.push(d1);
            chubcayInvitational.day_2.push(d2);
          }
        } else {
          if (record.tournament_category === "Blue Marline Cove Wahoo Open") {
            wahooOpen.day_1.push(data);
            wahooOpen.day_2.push(data);
          } else if (record.tournament_category === "Chub Cay Classic") {
            chubcay.day_1.push(data);
            chubcay.day_2.push(data);
          } else if (record.tournament_category === "Chub Cay Open") {
            chubcayOpen.day_1.push(data);
            chubcayOpen.day_2.push(data);
          } else if (record.tournament_category === "Chub Cay Invitational") {
            chubcayInvitational.day_1.push(data);
            chubcayInvitational.day_2.push(data);
          }
        }
      });

      return {
        wahooOpen,
        chubcay,
        chubcayOpen,
        chubcayInvitational,
      };
    }
  } catch (err) {
    console.log("Error fetching tournament data:", err);
    throw err;
  }
};
