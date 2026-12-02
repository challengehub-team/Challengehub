import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Smartphone } from "lucide-react";
import { Button, Container, Eyebrow } from "../components/ui.jsx";

export default function PaymentSuccess() {
  const [params] = useSearchParams();
  const reference = params.get("reference") || params.get("trxref");

  return (
    <section className="bg-panel py-[80px] max-[680px]:py-[55px]">
      <Container className="flex justify-center">
        <div className="w-full max-w-[640px] rounded-[18px] border border-line bg-white px-10 py-12 text-center shadow-[0_18px_50px_#17332312] max-[680px]:px-6 max-[680px]:py-9">
          <div className="mx-auto flex h-[74px] w-[74px] items-center justify-center rounded-full bg-[#e9f7ee]">
            <CheckCircle2 size={38} className="text-brand" />
          </div>

          <Eyebrow className="mt-6 justify-center">
            Payment received
          </Eyebrow>

          <h1 className="mt-3 font-heading text-[clamp(30px,4vw,42px)] font-bold leading-[1.15] tracking-[-1.4px] text-ink">
            Your access is being activated
          </h1>

          <p className="mt-4 text-[15px] leading-[1.8] text-muted">
            Paystack has confirmed your payment. Go back to the
            ChallengeHub app — your paid practice unlocks
            automatically within a few seconds.
          </p>

          {reference ? (
            <p className="mt-5 inline-block rounded-full border border-line bg-panel px-4 py-2 text-xs font-semibold text-muted">
              Reference:{" "}
              <span className="text-ink">{reference}</span>
            </p>
          ) : null}

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button as={Link} to="/#download">
              <Smartphone size={17} />
              Return to the app
              <ArrowRight size={16} />
            </Button>

            <Button
              as={Link}
              to="/"
              variant="outline"
              className="w-full sm:w-auto"
            >
              Back to home
            </Button>
          </div>

          <p className="mt-6 text-xs leading-6 text-muted">
            If the app does not reopen by itself, close this page
            and open ChallengeHub manually. Your payment is already
            saved.
          </p>
        </div>
      </Container>
    </section>
  );
}
