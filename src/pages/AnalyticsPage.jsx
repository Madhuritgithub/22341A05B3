import React, { useEffect, useState } from "react";


const AnalyticsPage = () => {
const [logs, setLogs] = useState([]);


useEffect(() => {
setLogs(JSON.parse(localStorage.getItem("logs")) || []);
}, []);


return (
<div>
<h2>Analytics Logs</h2>
<ul>
{logs.map((log, index) => (
<li key={index}>
[{log.timestamp}] ({log.type}) - {log.message}
</li>
))}
</ul>
</div>
);
};


export default AnalyticsPage;