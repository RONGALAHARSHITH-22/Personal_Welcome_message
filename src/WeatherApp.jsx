// Welcome.js
function Welcome(props) {
  return <h1>Welcome, {props.name}!</h1>;
}

// Example dynamic rendering in App.js
function App() {
  return (
    <div>
      <Welcome name="Deepak" />
      <Welcome name="Anjali" />
      <Welcome name="Suresh" />
    </div>
  );
}

export default App;