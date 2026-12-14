import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Eyebrow } from '@/components/ui/eyebrow';

/** 404 for any unknown address. Rendered outside the route groups, so it brings the public shell itself. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Container className="py-section">
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="mt-7 text-display">
            Page <em className="text-cocoa-500">not found</em>
          </h1>
          <div className="mt-10">
            <Button href="/">Back to home</Button>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
