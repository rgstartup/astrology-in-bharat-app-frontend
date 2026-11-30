import { clientAPI } from "@/actions";

import type { TestimonialReview } from "../testimonial/testimonial-carousel.component";

export async function fetchTestimonials() {
  return clientAPI.get<TestimonialReview[]>(
    "/reviews/platform/approved?limit=6",
  );
}

export default fetchTestimonials;
