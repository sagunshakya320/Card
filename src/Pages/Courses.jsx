import Card from "../components/Card";

function Courses() {
  return (
    <>
      <h1>Featured Courses</h1>

      <div className="cards">
        <Card
          image="https://picsum.photos/300/200?1"
          title="React for Beginners"
          description="Learn React from scratch."
          rating="4.8"
          price="$29"
          category="Frontend"
          buttonText="Enroll Now"
        />

        <Card
          image="https://picsum.photos/300/200?2"
          title="JavaScript Mastery"
          description="Become a JavaScript expert."
          rating="4.9"
          price="$39"
          category="Programming"
          buttonText="Enroll Now"
        />

        <Card
          image="https://picsum.photos/300/200?3"
          title="UI/UX Design"
          description="Design beautiful interfaces."
          rating="4.7"
          price="$35"
          category="Design"
          buttonText="Enroll Now"
        />
      </div>
    </>
  );
}

export default Courses;