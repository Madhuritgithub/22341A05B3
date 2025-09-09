import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import UrlShortenerPage from "./pages/UrlShortenerPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import { AppBar, Toolbar, Button } from "@mui/material";


const App = () => {
return (
<Router>
<AppBar position="static">
<Toolbar>
<Button color="inherit" component={Link} to="/shorten">
Shortener
</Button>
<Button color="inherit" component={Link} to="/analytics">
Analytics
</Button>
</Toolbar>
</AppBar>
<Routes>
<Route path="/shorten" element={<UrlShortenerPage />} />
<Route path="/analytics" element={<AnalyticsPage />} />
</Routes>
</Router>
);
};


export default App;