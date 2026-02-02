const parent = React.createElement("div", {id: "parent"}, React.createElement("div", {id: "child"}, [React.createElement("h1", {}, "mohin"), React.createElement("h2", {}, "hi")]));
const root = ReactDOM.createRoot(document.getElementById("root"));
const child = React.createElement("div", {id: "child"});
const h1 = React.createElement("h1", {}, "mohin");
// child.render(h1);
// parent.ap(child);
root.render(parent);