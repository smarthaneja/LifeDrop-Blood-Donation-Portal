import { bloodRequests } from "../data/mockData.js";

// Promise: simulates an API call. Resolves with filtered data after a short delay,
// rejects if something goes wrong. Replace the body with fetch() when a backend exists.
// Requests created on the "Request Blood" page are kept in localStorage (demo only, no backend).
export const getMyRequests = () => JSON.parse(localStorage.getItem("myRequests") || "[]");

export function createBloodRequest(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const request = {
        id: "my-" + Date.now(),
        mine: true,
        patientName: data.patientName.trim(),
        bloodGroup: data.bloodGroup,
        units: Number(data.units),
        urgency: data.urgency,
        hospital: data.hospital.trim(),
        city: data.city.trim(),
        phone: data.phone.trim(),
        distance: "Your request",
        date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        status: "Open",
      };
      localStorage.setItem("myRequests", JSON.stringify([request, ...getMyRequests()]));
      resolve(request);
    }, 500);
  });
}

export function fetchBloodRequests(filters = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const result = [...getMyRequests(), ...bloodRequests].filter((r) =>
          (!filters.bloodGroup || r.bloodGroup === filters.bloodGroup) &&
          (!filters.city || r.city.toLowerCase().includes(filters.city.toLowerCase())) &&
          (!filters.hospital || r.hospital.toLowerCase().includes(filters.hospital.toLowerCase())) &&
          (!filters.units || r.units >= Number(filters.units))
        );
        resolve(result);
      } catch (err) {
        reject(err);
      }
    }, 500);
  });
}
