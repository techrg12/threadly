import type { StarRatingProps } from "../types/Common";

const StarRating = (props: StarRatingProps) => {
  const { rating, maxstars = 5, showRating } = props
  const cleanRating = Number(rating) || 0

  return (
    <div className="flex items-center gap-2" >
      {Array.from({ length: maxstars }).map((_, index) => {
        const starValue = index + 1;
        const isFilled = cleanRating >= starValue;

        return (
          <svg
            key={index}
            xmlns="http://w3.org"
            viewBox="0 0 24 24"
            fill={isFilled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
            className={`w-4 h-4 ${isFilled ? "text-amber-400" : "text-gray-300"} transition-colors duration-150`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.48 3.499c.15-.434.77-.434.92 0l2.11 6.484a1 1 0 0 0 .95.69h6.818c.457 0 .647.587.278.858l-5.517 4.01a1 1 0 0 0-.364 1.118l2.11 6.484c.15.434-.352.798-.73.55l-5.517-4.01a1 1 0 0 0-1.176 0l-5.517 4.01c-.378.248-.88-.116-.73-.55l2.11-6.484a1 1 0 0 0-.364-1.118L2.244 11.54c-.369-.271-.18-.858.278-.858h6.818a1 1 0 0 0 .95-.69L11.48 3.5Z"
            />
          </svg>
        );
      })}
      {showRating && <span>{rating}/5</span>}
    </div>
  )

}

export default StarRating