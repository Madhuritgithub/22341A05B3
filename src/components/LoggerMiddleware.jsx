export const logEvent = (type, message) => {
const log = { timestamp: new Date().toISOString(), type, message };
const logs = JSON.parse(localStorage.getItem("logs")) || [];
logs.push(log);
localStorage.setItem("logs", JSON.stringify(logs));
};