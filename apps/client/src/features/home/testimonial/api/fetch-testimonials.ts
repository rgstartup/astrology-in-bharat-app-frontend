import { clientAPI } from "@/actions";

import type { TestimonialReview } from "../components/testimonial-carousel.component";

export async function fetchTestimonials() {
  return clientAPI.get<TestimonialReview[]>(
    "/reviews/platform/approved?limit=6",
  );
}

export default fetchTestimonials;
