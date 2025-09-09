import React from "react";

const UrlList = ({ urls, onOpen }) => {
  if (urls.length === 0) {
    return <p className="text-gray-500 mt-4">No URLs added yet.</p>;
  }

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4">Shortened URLs</h2>
      <table className="table-auto w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-4 py-2">Long URL</th>
            <th className="border border-gray-300 px-4 py-2">Short Code</th>
            <th className="border border-gray-300 px-4 py-2">Expiry (minutes)</th>
            <th className="border border-gray-300 px-4 py-2">Clicks</th>
            <th className="border border-gray-300 px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {urls.map((url, index) => (
            <tr key={index}>
              <td className="border border-gray-300 px-4 py-2">
                <a
                  href={url.longUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  {url.longUrl}
                </a>
              </td>
              <td className="border border-gray-300 px-4 py-2">{url.shortCode}</td>
              <td className="border border-gray-300 px-4 py-2">{url.expiry}</td>
              <td className="border border-gray-300 px-4 py-2">{url.clicks}</td>
              <td className="border border-gray-300 px-4 py-2">
                <button
                  onClick={() => onOpen(index)}
                  className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded"
                >
                  Open
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UrlList;
