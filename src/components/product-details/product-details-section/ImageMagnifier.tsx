import { Box, Portal } from "@mui/material";
import { useEffect, useRef, useState } from "react";

interface Props {
  /** Full image URL to display and zoom. */
  src: string;
  alt?: string;
  /** Border radius for the (clipped) container. Mirrors the parent container radius. */
  radius?: string;
  /** Zoom factor applied on hover. */
  zoom?: number;
}

const clamp = (value: number) => Math.min(100, Math.max(0, value));

/**
 * Lightweight, dependency-free image magnifier.
 *
 * Replaces `react-image-magnify`, which relies on React internals removed in
 * React 19 (`findDOMNode`, legacy lifecycles) and therefore crashes at mount.
 *
 * It zooms the image in-place following the cursor (transform-origin tracking),
 * preserving `object-fit: cover` and staying inside the rounded, overflow-hidden
 * container — so it can't be clipped like an external "beside" panel would be.
 * Clicking/tapping the image opens the full uncropped view.
 *
 * The full view is rendered through a Portal to <body>: inside the food
 * detail modal the magnifier sits within transformed, overflow-clipped
 * ancestors (the modal surface itself uses a permanent translate(), the
 * mobile drawer clips with overflow:hidden, and the media slider wraps
 * slides in a translate3d track). A plain position:fixed overlay there is
 * contained by the nearest transformed ancestor instead of the viewport —
 * it renders trapped inside the slide/modal box, cropped. Portalling to
 * <body> escapes all of those containing blocks at any z-index level.
 */
const ImageMagnifier = ({
  src,
  alt = "image",
  radius = "12px",
  zoom = 2.2,
}: Props) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; time: number } | null>(
    null,
  );
  const openedAtRef = useRef(0);
  const [origin, setOrigin] = useState("50% 50%");
  const [isZooming, setIsZooming] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const hasFinePointer = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const openOverlay = () => {
    // Clear any hover-zoom so returning from the full view never leaves the
    // in-place magnifier stuck zoomed (touch browsers may not fire the
    // matching mouseleave after a tap).
    setIsZooming(false);
    openedAtRef.current = Date.now();
    setShowOverlay(true);
  };

  // A tap opens via touchend, then the browser may still dispatch the
  // synthesized click onto the just-opened backdrop — ignore closings in
  // the first moments after opening so that click cannot undo the tap.
  const handleBackdropClick = () => {
    if (Date.now() - openedAtRef.current < 600) return;
    closeOverlay();
  };

  const closeOverlay = () => {
    setShowOverlay(false);
    setIsZooming(false);
  };

  useEffect(() => {
    if (!showOverlay) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeOverlay();
    };
    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [showOverlay]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const x = clamp(((e.clientX - rect.left) / rect.width) * 100);
    const y = clamp(((e.clientY - rect.top) / rect.height) * 100);
    setOrigin(`${x}% ${y}%`);
  };

  // Slider/modal touch handling can swallow the synthetic click a tap
  // produces on iOS Safari, so treat a short, near-stationary touch as a
  // tap explicitly. A swipe (which moves the slider) is not a tap and
  // must not open the full view.
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches?.[0];
    if (touch) {
      touchStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        time: Date.now(),
      };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || showOverlay) return;
    const touch = e.changedTouches?.[0];
    if (!touch) return;
    const moved = Math.hypot(touch.clientX - start.x, touch.clientY - start.y);
    if (moved <= 12 && Date.now() - start.time <= 500) {
      openOverlay();
    }
  };

  if (!src) return null;

  return (
    <>
      <Box
        ref={containerRef}
        onMouseEnter={() => {
          if (hasFinePointer()) setIsZooming(true);
        }}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMove}
        onClick={openOverlay}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        sx={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          borderRadius: radius,
          cursor: "zoom-in",
        }}
      >
        <Box
          component="img"
          src={src}
          alt={alt}
          draggable={false}
          loading="eager"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
            transformOrigin: origin,
            transform: isZooming ? `scale(${zoom})` : "none",
            transition: "transform 0.15s ease-out",
            willChange: "transform",
            pointerEvents: "none",
          }}
        />
      </Box>
      {showOverlay && (
        <Portal>
          <Box
            onClick={handleBackdropClick}
            sx={{
              position: "fixed",
              inset: 0,
              // Above the food detail drawer (modal z-index + 10) and
              // modals generally, now that the overlay lives on <body>.
              zIndex: 2000,
              backgroundColor: "rgba(0, 0, 0, 0.9)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "auto",
              touchAction: "pan-x pan-y pinch-zoom",
            }}
          >
            <Box
              component="img"
              src={src}
              alt={alt}
              draggable={false}
              onClick={(event) => event.stopPropagation()}
              sx={{
                maxWidth: "100%",
                maxHeight: "100%",
                width: "auto",
                height: "auto",
                objectFit: "contain",
                display: "block",
                touchAction: "pan-x pan-y pinch-zoom",
              }}
            />
            <Box
              component="button"
              type="button"
              aria-label="Close image"
              onClick={handleBackdropClick}
              sx={{
                position: "fixed",
                top: 16,
                right: 16,
                width: 44,
                height: 44,
                borderRadius: "50%",
                border: "none",
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                color: "#000",
                fontSize: "20px",
                lineHeight: 1,
                cursor: "pointer",
                zIndex: 2,
              }}
            >
              X
            </Box>
          </Box>
        </Portal>
      )}
    </>
  );
};

export default ImageMagnifier;
