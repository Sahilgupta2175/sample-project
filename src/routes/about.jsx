import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: About,
})


function About(){
    return (<div>
      <h1>Hello world from the About by Sahil</h1>
    </div>)
}