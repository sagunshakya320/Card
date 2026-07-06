import Card from "../components/Card";

function Testimonials() {
  return (
    <>
      <h1>Student Testimonials</h1>

      <div className="cards">
        <Card
          image="https://picsum.photos/300/200?7"
          title="Ram Udgar"
          description="Excellent learning experience!"
          buttonText="Read Story"
        />

        <Card
          image="https://picsum.photos/300/200?8"
          title="Sita Sharma"
          description="Very helpful instructors."
          buttonText="Read Story"
        />

        <Card
          image="https://picsum.photos/300/200?9"
          title="Hari Khatri"
          description="Highly recommended."
          buttonText="Read Story"
        />
      </div>
    </>
  );
}

export default Testimonials;