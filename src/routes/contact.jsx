import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  component: Contact,
});

function Contact() {
  return (
    <div>
      <h1>Hello world from the Contact by Sahil</h1>
    </div>
  );
}
