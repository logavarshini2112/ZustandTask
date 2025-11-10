import React, { useState } from "react";
import Storage from "./assets/Storage";
import Display from "./assets/Display";

export default function App() {
  const [page, setPage] = useState("storage");

  return (
    <div>
      {page === "storage" ? (
        <Storage goToDisplay={() => setPage("display")} />
      ) : (
        <Display goToStorage={() => setPage("storage")} />
      )}
    </div>
  );
}
