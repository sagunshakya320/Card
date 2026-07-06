import Card from "../components/Card";

function Instructors() {
  return (
    <>
      <h1>Top Instructors</h1>

      <div className="cards">
        <Card
          image="https://picsum.photos/300/200?4"
          title="John Doe"
          description="Senior React Developer"
          buttonText="View Profile"
        />

        <Card
          image="https://picsum.photos/300/200?5"
          title="Sarah Smith"
          description="UI/UX Expert"
          buttonText="View Profile"
        />

        <Card
          image="https://picsum.photos/300/200?6"
          title="Alex Johnson"
          description="JavaScript Mentor"
          buttonText="View Profile"
        />
      </div>
    </>
  );
}

export default Instructors;