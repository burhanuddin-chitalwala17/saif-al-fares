import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container center narrow">
        <span className="mark mark-lg" aria-hidden />
        <span className="eyebrow">Page not found</span>
        <h1 className="h-md">This scent has drifted away.</h1>
        <p>The page you were looking for has moved or no longer exists. Let us take you somewhere fragrant.</p>
        <div className="row-gap">
          <Link href="/shop" className="btn btn-primary">
            Shop the collection
          </Link>
          <Link href="/finder" className="btn btn-outline">
            Find your scent
          </Link>
        </div>
      </div>
    </section>
  );
}
