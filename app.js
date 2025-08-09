// Correct: it's createElement, not creatElement
const parent = React.createElement("div", { id: "parent" },
  [
    React.createElement("div", { id: "child" }, [
      React.createElement("h1", {}, "I am an h1 tag"),
      React.createElement("h2", {}, "I am an h2 tag")
    ]),
    React.createElement("div", { id: "child" }, [
      React.createElement("h1", {}, "I am an h1 tag"),
      React.createElement("h2", {}, "I am an h2 tag")
    ])
  ]
);

// Debug
console.log(parent);

// Mount to root
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
