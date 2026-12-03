import { Button } from '../components/common/Button'

export function NotFoundPage() {
  return (
    <section className="grid min-h-[60vh] place-content-center gap-6 px-4 text-center">
      <h1 className="text-4xl">Page not found</h1>
      <Button to="/" variant="bronze">Go to the homepage</Button>
    </section>
  )
}
