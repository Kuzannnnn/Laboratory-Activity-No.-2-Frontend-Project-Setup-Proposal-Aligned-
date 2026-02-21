/* src/data/mockData.js */
export const adminProfile = {
    name: "Admin",
    email: "admin@ustp.edu.ph"
};

export const systemMetrics = {
    currentOccupancy: 70,
    totalCapacity: 160,
    temp: 24,
    noise: 85
};

export const zoneData = [
    { id: 1, name: "Quiet Zone A", status: "Available", color: "#4CAF50" },
    { id: 2, name: "Quiet Zone B", status: "Available", color: "#4CAF50" },
    { id: 3, name: "Quiet Zone C", status: "Busy", color: "#F44336" },
    { id: 4, name: "Meeting Room", status: "Busy", color: "#F44336" }
];