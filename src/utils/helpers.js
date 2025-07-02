export const getTokenFromLocalStorage = () => {
  const tokenData = localStorage.getItem("authToken");

  if (!tokenData) {
    return { token: null, isValid: false, user: null };
  }

  try {
    const payload = JSON.parse(atob(tokenData.split(".")[1]));
    const currentTimestamp = Math.floor(Date.now() / 1000);

    if (payload.exp && currentTimestamp < payload.exp) {
      return { token: tokenData, isValid: true, user: payload.user || null };
    } else {
      return { token: null, isValid: false, user: null };
    }
  } catch (error) {
    console.error("Error parsing token from localStorage:", error);
    return { token: null, isValid: false, user: null };
  }
};

export const IsAdminLoggedIn = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return false;
  }

  return user?.role === "admin";
};

export const getCurrentDate = () => {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export const convertToFormData = (dataObj) => {
  const formData = new FormData();
  Object.entries(dataObj).forEach(([key, value]) => {
    formData.append(key, value);
  });
  return formData;
};

export const formatDateRange = (startDateStr, endDateStr) => {
  const startDate = new Date(startDateStr);
  const endDate = new Date(endDateStr);

  const startMonth = startDate.toLocaleString("en-US", { month: "long" });
  const endMonth = endDate.toLocaleString("en-US", { month: "long" });

  const startDay = startDate.getDate();
  const endDay = endDate.getDate();
  const year = endDate.getFullYear();

  function getOrdinal(n) {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  if (startMonth === endMonth) {
    return `${startMonth} ${getOrdinal(startDay)} to ${getOrdinal(
      endDay
    )}, ${year}`;
  } else {
    return `${startMonth} ${getOrdinal(startDay)} to ${getOrdinal(
      endDay
    )} ${endMonth}, ${year}`;
  }
};

export const formatFullDate = (isoDateStr) => {
  const date = new Date(isoDateStr);

  const getOrdinalSuffix = (n) => {
    const s = ["th", "st", "nd", "rd"];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  };

  const parts = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  })
    .formatToParts(date)
    .reduce((acc, part) => {
      if (part.type !== "literal") acc[part.type] = part.value;
      return acc;
    }, {});

  const dayWithSuffix = getOrdinalSuffix(Number(parts.day));
  return `${parts.weekday}, ${parts.month} ${dayWithSuffix} ${parts.year}`;
};
export const formatLocalTime = (time, timeZone) => {
  const date = new Date(time);

  const options = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: timeZone,
    timeZoneName: "short", // This will give the short time zone abbreviation
  };

  const formattedTime = new Intl.DateTimeFormat("en-US", options).format(date);

  return formattedTime; // Includes the time zone short form
};

export function getShortTimeZone(timeZone) {
  const date = new Date();
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timeZone,
    timeZoneName: "short",
  });
  const parts = formatter.formatToParts(date);
  const timeZonePart = parts.find((part) => part.type === "timeZoneName");
  return timeZonePart ? timeZonePart.value : "";
}