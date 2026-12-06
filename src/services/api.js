import { bloodRequests } from "../data/mockData.js";

// Promise: simulates an API call. Resolves with filtered data after a short delay,
// rejects if something goes wrong. Replace the body with fetch() when a backend exists.
export function fetchBloodRequests(filters = {}) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const result = bloodRequests.filter((r) =>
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
