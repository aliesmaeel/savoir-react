import React, { useState, useMemo, useEffect } from "react";
import { useLoaderData } from "react-router";
import useIcons from "~/hooks/imageHooks/useIcons";
import {
  DESCRIPTION_PROSE_CLASS,
  formatDescriptionHtml,
} from "~/utils/formatDescription";

export default function OffPlanDescription() {
  const { property } = useLoaderData() as { property: any };
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (showPopup) {
      // disable scrolling
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = "hidden";

      return () => {
        // re-enable scrolling on unmount
        document.body.style.overflow = originalStyle;
      };
    }
  }, [showPopup]);

  const icon = useIcons();

  const truncatePlainText = (value: string, wordLimit: number): string => {
    if (!value) return "";

    const words = value
      .replace(/<[^>]*>/g, " ")
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0);

    if (words.length <= wordLimit) return value.trim();

    return `${words.slice(0, wordLimit).join(" ")}...`;
  };

  const truncatedDescription = useMemo(() => {
    if (!property.description) return "";

    return formatDescriptionHtml(truncatePlainText(property.description, 85));
  }, [property.description]);

  const fullDescriptionWithBreaks = useMemo(() => {
    if (!property.description) return "";

    return formatDescriptionHtml(property.description);
  }, [property.description]);

  const shouldShowReadMore = useMemo(() => {
    if (!property.description) return false;

    const words = property.description
      .replace(/<[^>]*>/g, " ")
      .trim()
      .split(/\s+/)
      .filter((word: string) => word.length > 0);

    return words.length > 85;
  }, [property.description]);

  const handleOpenPopup = () => {
    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="flex w-full flex-col items-start gap-[29px]">
      <p className="CormorantGaramond text-[28px] font-[900] leading-[1.08] text-[#050505] [text-shadow:0_0_0.45px_#050505] lg:text-[34px]">
        {property.title}
      </p>

      <div className="flex w-full flex-col items-start gap-[4px]">
        <div
          className={DESCRIPTION_PROSE_CLASS}
          style={{ textShadow: "0 0 0.22px currentColor" }}
          dangerouslySetInnerHTML={{
            __html: truncatedDescription,
          }}
        />

        {shouldShowReadMore && (
          <button
            onClick={handleOpenPopup}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleOpenPopup();
              }
            }}
            className="CormorantGaramond mt-[4px] text-[13px] font-normal leading-[1.2] text-[#050505] transition-opacity duration-200 hover:opacity-70 focus:outline-none lg:text-[15px]"
            style={{ textShadow: "0 0 0.16px currentColor" }}
            aria-label="Read more"
            tabIndex={0}
          >
            Read more
          </button>
        )}
      </div>

      {showPopup && (
        <div className="fixed left-0 top-0 z-[99999] flex h-screen w-full items-center justify-center bg-[#00000066] px-[16px]">
          <div className="relative z-10 flex max-h-[75vh] w-full max-w-[759.75px] flex-col rounded-[15.711px] bg-white lg:rounded-[37.5px]">
            <div className="flex w-full flex-shrink-0 items-center justify-between bg-[#111111] px-[21px] py-[14px] lg:px-[40px] lg:py-[27px]">
              <p className="text-[15px] font-bold text-white lg:text-[29px]">
                {property.title}
              </p>

              <button onClick={handleClosePopup}>
                <img
                  loading="lazy"
                  src={icon.popupClose}
                  alt=""
                  className="w-[12px] brightness-0 invert lg:w-[24px]"
                />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-[21px] pb-[40px] pt-[20px] lg:px-[40px] lg:pb-[60px]">
              <div
                className={DESCRIPTION_PROSE_CLASS}
                style={{ textShadow: "0 0 0.22px currentColor" }}
                dangerouslySetInnerHTML={{
                  __html: fullDescriptionWithBreaks,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}