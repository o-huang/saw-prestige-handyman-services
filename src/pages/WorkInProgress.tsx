import { Link } from "react-router-dom";
import { HardHat, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
import { business } from "@/lib/business";

const WorkInProgress = ({ title }: { title: string }) => (
  <>
    <SEOHead
      title={`${title} | ${business.name}`}
      description={`The ${title} page is a work in progress.`}
      noIndex
    />
    <section className="flex min-h-[80vh] items-center justify-center bg-muted px-4 pt-32 pb-20 text-center">
      <div className="max-w-lg space-y-5">
        <HardHat aria-hidden="true" className="mx-auto h-14 w-14 text-accent" />
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary">
          {title}
        </h1>
        <p className="text-2xl font-semibold text-foreground">
          Work in progress
        </p>
        <p className="text-muted-foreground">
          We're still building this page. In the meantime, give us a call about
          your project.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/">Back to Home</Link>
          </Button>
          <Button
            asChild
            className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-bold"
          >
            <a href={business.phoneHref}>
              <Phone aria-hidden="true" className="w-4 h-4" />
              {business.phone}
            </a>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default WorkInProgress;
