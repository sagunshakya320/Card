import Card from "../components/Card";

function Workshops() {
  return (
    <>
      <h1>Upcoming Workshops</h1>

      <div className="cards">
        <Card
          image="https://picsum.photos/300/200?10"
          title="AI Bootcamp"
          description="Learn AI hands-on."
          buttonText="Register"
        />

        <Card
          image="https://picsum.photos/300/200?11"
          title="Web Development"
          description="Build modern websites."
          buttonText="Register"
        />

        <Card
          image="https://picsum.photos/300/200?12"
          title="Startup Ideation"
          description="Turn ideas into startups."
          buttonText="Register"
        />
      </div>
    </>
  );
}

export default Workshops;