import React, { useState } from "react";
import UrlForm from "../components/UrlForm";
import UrlList from "../components/UrlList";

const UrlShortenerPage = () => {
  const [urls, setUrls] = useState([]);

  const addUrl = (newUrl) => {
    setUrls([...urls, newUrl]);
  };

  const handleOpen = (index) => {
    const updatedUrls = [...urls];
    updatedUrls[index].clicks += 1; // increment clicks
    setUrls(updatedUrls);

    // open the original URL
    window.open(updatedUrls[index].longUrl, "_blank");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">URL Shortener</h1>
      <UrlForm onAddUrl={addUrl} />
      <UrlList urls={urls} onOpen={handleOpen} />
    </div>
  );
};

export default UrlShortenerPage;
