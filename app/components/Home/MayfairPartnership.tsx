import { useRef } from "react";
import { useState } from "react";
import LondonMeetingForm from "./LondonMeetingForm";

const partnershipCopy =
  "Savoir Privé Properties is now the exclusive member of Mayfair International Realty in Dubai. Our clients can begin their search at The Mayfair Office on Maddox Street, and complete it with us here.";

export default function MayfairPartnership() {
  const detailsRef = useRef<HTMLDialogElement>(null);
  const [meetingOpen, setMeetingOpen] = useState(false);

  return (
    <section
      aria-labelledby="mayfair-heading"
      className="w-full bg-white text-[#111111]"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[24px] py-[36px] lg:px-[52px] lg:py-[64px]">
        <div className="mb-[32px] flex items-center justify-center gap-[18px] lg:mb-[56px]">
          <span aria-hidden="true" className="h-px w-[36px] bg-[#918A81] lg:w-[56px]" />
          <p className="Jakarta text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[#595550]">
            Exclusive in Dubai
          </p>
          <span aria-hidden="true" className="h-px w-[36px] bg-[#918A81] lg:w-[56px]" />
        </div>

        <div className="grid grid-cols-1 items-start gap-[36px] lg:grid-cols-[1.17fr_0.83fr] lg:gap-[72px]">
          <div className="min-w-0 lg:col-start-2 lg:row-start-1">
            <h2
              id="mayfair-heading"
              className="CormorantGaramond text-[28px] leading-[1.05] text-[#0A0A0A] lg:text-[44px]"
            >
              Your Dubai home,<br />
              <span className="italic">with a London address</span>
            </h2>

            <div aria-hidden="true" className="my-[24px] h-px w-[56px] bg-[#DEDAD4] lg:my-[28px]" />

            <div className="space-y-[16px] text-[15px] leading-[200%] text-[#111111] [text-wrap:pretty] lg:text-[18px]">
              <p>
                Savoir Privé Properties is now the exclusive member of Mayfair
                International Realty in Dubai.
              </p>
              <p>
                Our clients can begin their search at The Mayfair Office on
                Maddox Street, and complete it with us here.
              </p>
            </div>
          </div>

          <figure className="min-w-0 lg:col-start-1 lg:row-start-1">
            <img
              src="/images/mayfair/the-mayfair-office.jpg"
              alt="The Mayfair Office entrance at 41–43 Maddox Street, London"
              width={1048}
              height={590}
              loading="lazy"
              className="aspect-[5/4] w-full object-cover object-left"
            />
            <figcaption className="mt-[16px] flex flex-wrap items-baseline justify-between gap-x-[16px] gap-y-[8px] text-[#918A81]">
              <span className="CormorantGaramond text-[16px] italic lg:text-[18px]">
                The Mayfair Office, 41–43 Maddox Street
              </span>
              <span className="Jakarta text-[10px] uppercase tracking-[0.2em]">
                London W1
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="mx-auto mt-[28px] flex w-full max-w-[572px] flex-col items-center text-center lg:mt-[36px]">
            <div className="mb-[28px] flex w-full items-center justify-center gap-[20px] border-y border-[#DEDAD4] py-[28px] lg:mb-[36px] lg:gap-[24px] lg:py-[32px]">
              <span
                role="img"
                aria-label="Savoir Privé Properties"
                className="block aspect-[2000/671] w-[90px] shrink-0 bg-[#98938C] lg:w-[100px]"
                style={{
                  maskImage: "url('/images/mayfair/savoir-prive-logo-black.png')",
                  maskSize: "contain",
                  maskRepeat: "no-repeat",
                  maskPosition: "center",
                  WebkitMaskImage: "url('/images/mayfair/savoir-prive-logo-black.png')",
                  WebkitMaskSize: "contain",
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskPosition: "center",
                }}
              />
              <span aria-hidden="true" className="h-[34px] w-px shrink-0 bg-[#DEDAD4]" />
              <img
                src="/images/mayfair/mayfair-international-logo-grey.png"
                alt="Mayfair International"
                width={1952}
                height={488}
                loading="lazy"
                className="h-auto w-[140px] min-w-0 object-contain lg:w-[156px]"
              />
            </div>

            <div className="flex w-full flex-col items-center gap-[18px]">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => detailsRef.current?.showModal()}
                className="Jakarta min-h-[48px] w-full border border-[#111111] px-[20px] py-[16px] text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-4 lg:w-auto lg:px-[32px]"
              >
                Discover the partnership
              </button>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setMeetingOpen(true)}
                className="Jakarta border-b border-[#918A81] pb-[7px] pt-[4px] text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors hover:text-[#8C6E32] focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Arrange a London meeting
              </button>
            </div>
        </div>
      </div>

      <dialog
        ref={detailsRef}
        aria-labelledby="mayfair-details-heading"
        className="fixed inset-0 m-auto max-h-[85vh] w-[calc(100%-48px)] max-w-[600px] overflow-y-auto bg-white p-[24px] text-[#111111] backdrop:bg-black/50 lg:p-[40px]"
      >
        <form method="dialog" className="mb-[24px] flex justify-end">
          <button type="submit" autoFocus className="text-[15px] underline underline-offset-4">
            Close
          </button>
        </form>
        <h2 id="mayfair-details-heading" className="CormorantGaramond text-[28px] leading-[1.05] lg:text-[44px]">
          Your Dubai home, <span className="italic">with a London address</span>
        </h2>
        <p className="mt-[24px] text-[15px] leading-[200%] lg:text-[18px]">{partnershipCopy}</p>
        <p className="mt-[24px] text-[15px] leading-[200%] lg:text-[18px]">
          The Mayfair Office<br />41–43 Maddox Street, London W1
        </p>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => {
            detailsRef.current?.close();
            setMeetingOpen(true);
          }}
          className="mt-[28px] inline-block border border-[#111111] px-[24px] py-[16px] text-[15px] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
        >
          Arrange a London meeting
        </button>
      </dialog>
      {meetingOpen && <LondonMeetingForm onClose={() => setMeetingOpen(false)} />}
    </section>
  );
}

